import { readFile } from "node:fs/promises";
import { dimensions, questions, originalQuestions, starredQuestions } from "../public/quiz-data.js";
import { buildNarrativeProfile, rankNarrativeProfiles } from "../public/narrative-matching.js";

const RUNS = Math.max(1000, Math.min(100000, Number(process.env.SIM_RUNS || 10000)));
const average = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function questionStats(questionSet, dimension) {
  const rows = questionSet.map(question => question.a.map(answer => Number(answer[1][dimension] || 0)));
  const means = rows.map(average);
  return {
    mean: means.reduce((sum, value) => sum + value, 0),
    sd: Math.sqrt(rows.reduce((sum, values, index) =>
      sum + average(values.map(value => (value - means[index]) ** 2)), 0)) || 1
  };
}

function buildStats(questionSet) {
  return Object.fromEntries(dimensions.map(dimension => [dimension, questionStats(questionSet, dimension)]));
}

function getTraits(selected, questionSet, stats) {
  return Object.fromEntries(dimensions.map(dimension => {
    const raw = questionSet.reduce((sum, question) => {
      const index = selected.get(question);
      return sum + Number(question.a[index][1][dimension] || 0);
    }, 0);
    const z = (raw - stats[dimension].mean) / stats[dimension].sd;
    return [dimension, Math.round(100 / (1 + Math.exp(-z)))];
  }));
}

function seededRandom(seed = 20261218) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function softmaxChoice(question, latent, temperature, random) {
  const utilities = question.a.map(answer => dimensions.reduce((sum, dimension) => {
    const values = question.a.map(option => Number(option[1][dimension] || 0));
    const centered = Number(answer[1][dimension] || 0) - average(values);
    return sum + centered * latent[dimension];
  }, 0));
  const max = Math.max(...utilities);
  const weights = utilities.map(value => Math.exp((value - max) / temperature));
  const total = weights.reduce((sum, value) => sum + value, 0);
  let pick = random() * total;
  for (let index = 0; index < weights.length; index++) {
    pick -= weights[index];
    if (pick <= 0) return index;
  }
  return weights.length - 1;
}

function createLatent(mode, run, random) {
  if (mode === "random") return null;
  if (mode === "human-trend") {
    return Object.fromEntries(dimensions.map(dimension => [dimension, (random() * 2 - 1) * 0.8]));
  }
  const archetypes = [];
  for (let i = 0; i < dimensions.length; i++) {
    archetypes.push(Object.fromEntries(dimensions.map((dimension, index) => [dimension, index === i ? 1.25 : -0.18])));
  }
  for (let i = 0; i < dimensions.length; i++) {
    const next = (i + 1) % dimensions.length;
    archetypes.push(Object.fromEntries(dimensions.map((dimension, index) => [dimension, index === i || index === next ? 0.9 : -0.2])));
  }
  const template = archetypes[run % archetypes.length];
  return Object.fromEntries(dimensions.map(dimension => [dimension, template[dimension] + (random() * 2 - 1) * 0.12]));
}

const profileData = JSON.parse(await readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"));
if (!Array.isArray(profileData.profiles) || profileData.profiles.length !== 400) {
  throw new Error("O dataset precisa conter exatamente os 400 dossiês esperados.");
}
if (originalQuestions.length !== 50 || starredQuestions.length !== 40 || questions.length !== 90) {
  throw new Error("O quiz precisa conter 50 perguntas originais + 40 especiais = 90.");
}
const characters = profileData.profiles.map(profile => buildNarrativeProfile(profile));
if (characters.length !== 400) throw new Error("O ranking deve receber todos os 400 personagens.");

const targetIds = [...new Set(starredQuestions.flatMap(question => question.targetProfiles || []))];
const ordinaryStarred = starredQuestions.filter(question => !question.targetProfiles);
const originalStats = buildStats(originalQuestions);
const starredStats = buildStats(ordinaryStarred);
const targetedQuestionsById = Object.fromEntries(targetIds.map(id => [
  id, starredQuestions.filter(question => question.targetProfiles?.includes(String(id)))
]));
const targetedStatsById = Object.fromEntries(targetIds.map(id => [
  id, buildStats(targetedQuestionsById[id])
]));

function focusedTraits(selected, questionsForProfile, stats) {
  const result = {};
  for (const dimension of dimensions) {
    const subset = questionsForProfile.filter(question => question.focus === dimension);
    if (!subset.length) continue;
    const raw = subset.reduce((sum, question) => sum + Number(question.a[selected.get(question)][1][dimension] || 0), 0);
    const mean = subset.reduce((sum, question) => sum + stats[dimension].mean / Math.max(1, questionsForProfile.length), 0);
    const variance = subset.reduce((sum, question) => {
      const values = question.a.map(answer => Number(answer[1][dimension] || 0));
      const m = average(values);
      return sum + average(values.map(value => (value - m) ** 2));
    }, 0);
    const z = (raw - mean) / (Math.sqrt(variance) || 1);
    result[dimension] = Math.round(100 / (1 + Math.exp(-z)));
  }
  return result;
}

function runScenario(mode, scenarioSeed) {
  const random = seededRandom(scenarioSeed);
  const wins = new Map();
  const targetWins = new Map();
  const coverageWins = new Map();
  const topThree = new Map();
  for (let run = 0; run < RUNS; run++) {
    const latent = createLatent(mode, run, random);
    const temperature = mode === "personality-coherent" ? 0.42 : 1.05;
    const selected = new Map(questions.map(question => [
      question,
      mode === "random" ? Math.floor(random() * question.a.length) : softmaxChoice(question, latent, temperature, random)
    ]));
    const traits = getTraits(selected, originalQuestions, originalStats);
    const partialTraits = focusedTraits(selected, ordinaryStarred, starredStats);
    const partialUserTraitsByProfile = Object.fromEntries(targetIds.map(id => {
      const targeted = focusedTraits(selected, targetedQuestionsById[id], targetedStatsById[id]);
      return [String(id), { ...partialTraits, ...targeted }];
    }));
    const ranking = rankNarrativeProfiles(traits, characters, {
      partialUserTraits: partialTraits,
      partialUserTraitsByProfile
    });
    if (ranking.length !== 400) throw new Error(`Ranking incompleto na simulação ${run}: ${ranking.length}/400`);
    const winner = ranking[0];
    wins.set(winner.name, (wins.get(winner.name) || 0) + 1);
    coverageWins.set(winner.coverage, (coverageWins.get(winner.coverage) || 0) + 1);
    for (const item of ranking.slice(0, 3)) topThree.set(item.name, (topThree.get(item.name) || 0) + 1);
    if (targetIds.includes(String(winner.apiId))) targetWins.set(winner.name, (targetWins.get(winner.name) || 0) + 1);
  }
  const sorted = [...wins.entries()].sort((a, b) => b[1] - a[1]);
  const targetSummary = targetIds.map(id => {
    const profile = characters.find(item => item.apiId === String(id));
    return [profile?.name || id, targetWins.get(profile?.name) || 0];
  });
  return {
    mode,
    sorted,
    targetSummary,
    topThreeShare: [...topThree.values()].reduce((sum, count) => sum + count, 0) / (RUNS * 3) * 100,
    coverageWins
  };
}

const scenarios = [
  ["random", 20261218],
  ["human-trend", 20261219],
  ["personality-coherent", 20261220]
];
console.log("Simulação offline de robustez do WHO ARE YOU? — 400 perfis / 90 perguntas.");
console.log(`Execuções por cenário: ${RUNS.toLocaleString("pt-BR")} | avaliações de perfil: ${(RUNS * scenarios.length * 400).toLocaleString("pt-BR")}`);
console.log("Cenários: escolha uniforme; tendências humanas moderadas; respostas coerentes com arquétipos de personalidade.");
for (const [mode, seed] of scenarios) {
  const result = runScenario(mode, seed);
  const label = mode === "random" ? "ALEATÓRIO" : mode === "human-trend" ? "TENDÊNCIA HUMANA" : "PERFIL COERENTE";
  console.log(`\n=== ${label} ===`);
  console.log(`Personagens distintos vencedores: ${result.sorted.length}/400`);
  console.log(`Concentração média do top 3 (presença nas três primeiras posições): ${result.topThreeShare.toFixed(2)}%`);
  console.log("Quatro perfis com perguntas direcionadas:");
  for (const [name, count] of result.targetSummary) console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}% de vitórias`);
  console.log("Top 5:");
  for (const [name, count] of result.sorted.slice(0, 5)) console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
