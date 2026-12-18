import { readFile } from "node:fs/promises";
import { dimensions, questions, originalQuestions, starredQuestions } from "../public/quiz-v2.js";
import { buildNarrativeProfile, rankNarrativeProfiles, normalizeTargetedTrait, selectFairTopN, topNInclusionProbability } from "../public/narrative-matching.js";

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
const selection = JSON.parse(await readFile(new URL("../public/data/hero-profile-ids.json", import.meta.url), "utf8"));
const selectedIds = selection.selectedHeroIds.map(String);
const selectedSet = new Set(selectedIds);
if (!Array.isArray(profileData.profiles) || profileData.profiles.length !== 141) throw new Error("O catálogo narrativo precisa conter exatamente os 141 heróis selecionados.");
if (selectedIds.length !== 141 || selectedSet.size !== 141 || profileData.profiles.some(p => !selectedSet.has(String(p.apiId))) || selectedIds.some(id => !profileData.profiles.some(p => String(p.apiId) === id))) throw new Error("O catálogo precisa corresponder exatamente à seleção editorial de 141 IDs.");
if (originalQuestions.length !== 22 || starredQuestions.length !== 8 || questions.length !== 30) throw new Error("O quiz precisa conter exatamente 22 perguntas originais + 8 especiais = 30.");
const profilesById = new Map(profileData.profiles.map(p => [String(p.apiId), p]));
const characters = selectedIds.map(id => buildNarrativeProfile(profilesById.get(id)));
if (characters.length !== 141) throw new Error(`O ranking precisa receber os 141 heróis selecionados, não ${characters.length}.`);
if (characters.some(profile => profile.validDimensionCount !== 8)) {
  throw new Error("Todos os heróis elegíveis precisam ter as oito dimensões utilizáveis.");
}

const targetIds = [...new Set(starredQuestions.flatMap(question => question.targetProfiles || []))];
const ordinaryStarred = starredQuestions.filter(question => !question.targetProfiles);
const originalStats = buildStats(originalQuestions);
const targetedQuestionsById = Object.fromEntries(targetIds.map(id => [
  id, starredQuestions.filter(question => question.targetProfiles?.includes(String(id)))
]));

function focusedTraits(selected, questionsForProfile) {
  const result = {};
  for (const dimension of dimensions) {
    const subset = questionsForProfile.filter(question => question.focus === dimension);
    if (!subset.length) continue;
    const selectedIndices = subset.map(question => selected.get(question));
    result[dimension] = normalizeTargetedTrait(subset, selectedIndices, dimension);
  }
  return result;
}

function runScenario(mode, scenarioSeed) {
  const random = seededRandom(scenarioSeed);
  const wins = new Map();
  const topTenWins = new Map();
  const targetWins = new Map();
  const targetTopThree = new Map();
  const coverageWins = new Map();
  const topThree = new Map();
  const coverageTopThree = new Map();
  const traitSamples = Object.fromEntries(targetIds.map(id => [id, { generic: [], targeted: [] }]));
  for (let run = 0; run < RUNS; run++) {
    const latent = createLatent(mode, run, random);
    const temperature = mode === "personality-coherent" ? 0.42 : 1.05;
    const selected = new Map(questions.map(question => [
      question,
      mode === "random" ? Math.floor(random() * question.a.length) : softmaxChoice(question, latent, temperature, random)
    ]));
    const traits = getTraits(selected, originalQuestions, originalStats);
    const partialTraits = focusedTraits(selected, ordinaryStarred);
    const targetedById = Object.fromEntries(targetIds.map(id => [id, focusedTraits(selected, targetedQuestionsById[id])]));
    const partialUserTraitsByProfile = Object.fromEntries(targetIds.map(id => [
      String(id), { ...partialTraits, ...targetedById[id] }
    ]));
    for (const id of targetIds) {
      const profile = characters.find(item => item.apiId === String(id));
      const dimension = Object.keys(profile?.dimensions || {})[0];
      if (dimension && Number.isFinite(targetedById[id][dimension])) {
        traitSamples[id].generic.push(traits[dimension]);
        traitSamples[id].targeted.push(targetedById[id][dimension]);
      }
    }
    const ranking = rankNarrativeProfiles(traits, characters, {
      partialUserTraits: partialTraits,
      partialUserTraitsByProfile
    });
    if (ranking.length !== 75) throw new Error(`Ranking incompleto na simulação ${run}: ${ranking.length}/75`);
    const winner = ranking[0];
    wins.set(winner.name, (wins.get(winner.name) || 0) + 1);
    const fairTopTen = selectFairTopN(ranking, { topN: 10, relevanceSlots: 4, random });
    for (const item of fairTopTen) topTenWins.set(item.name, (topTenWins.get(item.name) || 0) + 1);
    coverageWins.set(winner.coverage, (coverageWins.get(winner.coverage) || 0) + 1);
    for (const item of ranking.slice(0, 3)) {
      topThree.set(item.name, (topThree.get(item.name) || 0) + 1);
      coverageTopThree.set(item.coverage, (coverageTopThree.get(item.coverage) || 0) + 1);
      if (targetIds.includes(String(item.apiId))) targetTopThree.set(item.name, (targetTopThree.get(item.name) || 0) + 1);
    }
    if (targetIds.includes(String(winner.apiId))) targetWins.set(winner.name, (targetWins.get(winner.name) || 0) + 1);
  }
  const sorted = characters
    .map(profile => [profile.name, wins.get(profile.name) || 0, profile.validDimensionCount])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const sortedTopTen = characters
    .map(profile => [profile.name, topTenWins.get(profile.name) || 0, profile.validDimensionCount])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const belowOnePercentTopTen = sortedTopTen.filter(([, count]) => count / RUNS < 0.01).map(([name]) => name);
  const minimumTopTenRate = Math.min(...sortedTopTen.map(([, count]) => count / RUNS * 100));
  const sortedTopThree = characters
    .map(profile => [profile.name, topThree.get(profile.name) || 0, profile.validDimensionCount])
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const zeroWinProfiles = sorted.filter(([, count]) => count === 0).map(([name]) => name);
  const topThreeConcentration = sortedTopThree.slice(0, 3).reduce((sum, [, count]) => sum + count, 0) / (RUNS * 3) * 100;
  const coverageBuckets = {};
  for (const profile of characters) {
    const count = profile.validDimensionCount;
    const bucket = count === 0 ? "0" : count <= 2 ? "1-2" : count <= 4 ? "3-4" : count <= 6 ? "5-6" : "7-8";
    coverageBuckets[bucket] ||= { profiles: 0, wins: 0 };
    coverageBuckets[bucket].profiles++;
    coverageBuckets[bucket].wins += wins.get(profile.name) || 0;
  }
  const targetSummary = targetIds.map(id => {
    const profile = characters.find(item => item.apiId === String(id));
    return [profile?.name || id, targetWins.get(profile?.name) || 0];
  });
  return {
    mode, sorted, sortedTopTen, belowOnePercentTopTen, minimumTopTenRate, sortedTopThree, zeroWinProfiles, targetSummary, targetTopThree, traitSamples,
    topThreeConcentration, coverageWins, coverageTopThree, coverageBuckets
  };
}

const scenarios = [
  ["random", 20261218],
  ["human-trend", 20261219],
  ["personality-coherent", 20261220]
];
console.log("Simulação offline de robustez do WHO ARE YOU? — 75 perfis da seleção principal disponíveis / 30 perguntas.");
console.log(`Execuções por cenário: ${RUNS.toLocaleString("pt-BR")} | avaliações de perfil: ${(RUNS * scenarios.length * 75).toLocaleString("pt-BR")}`);
console.log("Cenários: escolha uniforme; tendências humanas moderadas; respostas coerentes com arquétipos de personalidade.");
for (const [mode, seed] of scenarios) {
  const result = runScenario(mode, seed);
  const label = mode === "random" ? "ALEATÓRIO" : mode === "human-trend" ? "TENDÊNCIA HUMANA" : "PERFIL COERENTE";
  console.log(`\n=== ${label} ===`);
  const distinctWinners = result.sorted.filter(([, count]) => count > 0).length;
  console.log(`Personagens distintos vencedores: ${distinctWinners}/75`);
  console.log(`Perfis sem nenhuma vitória em 1º lugar: ${result.zeroWinProfiles.length}/75`);
  console.log(`Menor frequência observada no top 10: ${result.minimumTopTenRate.toFixed(2)}%`);
  console.log(`Personagens abaixo de 1% no top 10: ${result.belowOnePercentTopTen.length}/75`);
  console.log(`Garantia teórica por perfil fora do top 4: ${(topNInclusionProbability(75,4,6,4)*100).toFixed(3)}%`);
  console.log(`Concentração dos três perfis mais frequentes no top 3: ${result.topThreeConcentration.toFixed(2)}% das vagas de top 3`);
  console.log("Cobertura dos dossiês (perfis / vitórias):");
  for (const [bucket, data] of Object.entries(result.coverageBuckets)) console.log(`  ${bucket} dimensões: ${data.profiles} perfis / ${data.wins} vitórias`);
  console.log("Quatro perfis com perguntas direcionadas (vitórias / presença no top 3):");
  for (const [name, count] of result.targetSummary) console.log(`  ${name}: ${(count / RUNS * 100).toFixed(2)}% / ${((result.targetTopThree.get(name) || 0) / RUNS * 100).toFixed(2)}%`);
  console.log("Cobertura das vagas de top 3:");
  for (const [coverage, count] of [...result.coverageTopThree.entries()].sort((a, b) => a[0] - b[0])) console.log(`  ${coverage}/8 dimensões: ${(count / (RUNS * 3) * 100).toFixed(2)}%`);
  if (mode === "human-trend") {
    console.log("Dispersão dos traços genéricos vs. direcionados (média / desvio-padrão):");
    for (const [id, sample] of Object.entries(result.traitSamples)) {
      const profile = characters.find(item => item.apiId === id);
      const stats = values => ({ mean: average(values), sd: Math.sqrt(average(values.map(value => (value - average(values)) ** 2))) });
      const generic = stats(sample.generic), targeted = stats(sample.targeted);
      console.log(`  ${profile?.name || id}: genérico ${generic.mean.toFixed(1)} / ${generic.sd.toFixed(1)}; direcionado ${targeted.mean.toFixed(1)} / ${targeted.sd.toFixed(1)}`);
    }
  }
  console.log("Top 10 por frequência de aparição:");
  for (const [name, count] of result.sortedTopTen.slice(0, 10)) console.log(`  ${name}: ${(count / RUNS * 100).toFixed(2)}% (${count} aparições)`);
  if (result.belowOnePercentTopTen.length) console.log("Abaixo de 1% no top 10: " + result.belowOnePercentTopTen.join("; "));
  console.log("Perfis sem vitória (primeiros 40): " + (result.zeroWinProfiles.slice(0, 40).join("; ") || "nenhum"));
  console.log("Três nomes mais frequentes no top 3:");
  for (const [name, count] of result.sortedTopThree.slice(0, 3)) console.log(`  ${name}: ${(count / (RUNS * 3) * 100).toFixed(2)}% das vagas`);
}
