import { readFile } from "node:fs/promises";
import { dimensions, questions, originalQuestions, starredQuestions } from "../public/quiz-data.js";
import { buildNarrativeProfile, rankNarrativeProfiles } from "../public/narrative-matching.js";

const RUNS = Math.max(1000, Math.min(250000, Number(process.env.SIM_RUNS || 50000)));
const average = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function questionStats(questionSet, dimension) {
  let mean = 0, variance = 0;
  for (const question of questionSet) {
    const values = question.a.map(answer => Number(answer[1][dimension] || 0));
    const questionMean = average(values);
    mean += questionMean;
    variance += average(values.map(value => (value - questionMean) ** 2));
  }
  return { mean, sd: Math.sqrt(variance) || 1 };
}

function getTraits(selected, questionSet) {
  const traits = {};
  for (const dimension of dimensions) {
    const raw = questionSet.reduce((sum, question) => {
      const index = selected.get(question);
      return sum + Number(question.a[index][1][dimension] || 0);
    }, 0);
    const stats = questionStats(questionSet, dimension);
    const z = (raw - stats.mean) / stats.sd;
    traits[dimension] = Math.round(100 / (1 + Math.exp(-z)));
  }
  return traits;
}

function getFocusedTraits(selected, questionPool = starredQuestions.filter(question => !question.targetProfiles)) {
  const traits = {};
  for (const dimension of dimensions) {
    const focusedQuestions = questionPool.filter(question => question.focus === dimension);
    const raw = focusedQuestions.reduce((sum, question) => {
      const index = selected.get(question);
      return sum + Number(question.a[index][1][dimension] || 0);
    }, 0);
    const stats = questionStats(focusedQuestions, dimension);
    const z = (raw - stats.mean) / stats.sd;
    traits[dimension] = Math.round(100 / (1 + Math.exp(-z)));
  }
  return traits;
}

function getCharacterTargetedTraits(selected, profileId, baseTraits) {
  const traits = { ...baseTraits };
  const targetedQuestions = starredQuestions.filter(question =>
    question.targetProfiles?.includes(String(profileId))
  );
  for (const dimension of new Set(targetedQuestions.map(question => question.focus))) {
    const focusedQuestions = targetedQuestions.filter(question => question.focus === dimension);
    const raw = focusedQuestions.reduce((sum, question) => {
      const index = selected.get(question);
      return sum + Number(question.a[index][1][dimension] || 0);
    }, 0);
    const stats = questionStats(focusedQuestions, dimension);
    const z = (raw - stats.mean) / stats.sd;
    traits[dimension] = Math.round(100 / (1 + Math.exp(-z)));
  }
  return traits;
}

function seededRandom(seed = 20261218) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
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

const random = seededRandom();
const wins = new Map();
const coverageCounts = new Map();
const incompleteWins = new Map();
const targetedWins = new Map();
const topScores = [];
let rankedCount = 0;

for (let run = 0; run < RUNS; run++) {
  const selected = new Map(questions.map(question => [question, Math.floor(random() * question.a.length)]));
  const traits = getTraits(selected, originalQuestions);
  const partialTraits = getFocusedTraits(selected);
  const targetedIds = [...new Set(starredQuestions.flatMap(question => question.targetProfiles || []))];
  const partialUserTraitsByProfile = Object.fromEntries(
    targetedIds.map(id => [String(id), getCharacterTargetedTraits(selected, id, partialTraits)])
  );
  const ranking = rankNarrativeProfiles(traits, characters, {
    partialUserTraits: partialTraits,
    partialUserTraitsByProfile
  });
  if (ranking.length !== 400) throw new Error(`Ranking incompleto na simulação ${run}: ${ranking.length}/400`);
  rankedCount += ranking.length;
  const winner = ranking[0];
  wins.set(winner.name, (wins.get(winner.name) || 0) + 1);
  coverageCounts.set(winner.coverage, (coverageCounts.get(winner.coverage) || 0) + 1);
  if (winner.coverage < 8) incompleteWins.set(winner.name, (incompleteWins.get(winner.name) || 0) + 1);
  if (targetedIds.includes(String(winner.apiId))) {
    targetedWins.set(winner.name, (targetedWins.get(winner.name) || 0) + 1);
  }
  topScores.push(winner.score);
}

const ranking = [...wins.entries()].sort((a, b) => b[1] - a[1]);
const top3Share = ranking.slice(0, 3).reduce((sum, [, count]) => sum + count, 0) / RUNS * 100;
topScores.sort((a, b) => a - b);
const percentile = p => topScores[Math.floor((topScores.length - 1) * p)];
console.log("Simulação offline: respostas sorteadas para todas as 90 perguntas.");
console.log(`Perguntas originais: ${originalQuestions.length} | perguntas especiais ★: ${starredQuestions.length} | total: ${questions.length}`);
console.log(`Dossiês narrativos: ${profileData.profiles.length}`);
console.log("Personagens considerados por resposta: 400/400");
console.log(`Simulações: ${RUNS.toLocaleString("pt-BR")}`);
console.log(`Total de avaliações de perfil: ${rankedCount.toLocaleString("pt-BR")}`);
console.log(`Personagens diferentes que venceram ao menos uma vez: ${ranking.length}`);
console.log(`Concentração dos 3 resultados mais frequentes: ${top3Share.toFixed(2)}%`);
console.log(`Afinidade estimada ajustada por cobertura: P10 ${percentile(.10).toFixed(1)} | mediana ${percentile(.50).toFixed(1)} | P90 ${percentile(.90).toFixed(1)}`);
console.log("Cobertura dos resultados vencedores:");
for (const [coverage, count] of [...coverageCounts.entries()].sort((a, b) => a[0] - b[0])) {
  console.log(`${coverage}/8 dimensões: ${(count / RUNS * 100).toFixed(2)}%`);
}
console.log("Vitórias dos quatro personagens com perguntas direcionadas:");
for (const [name, count] of [...targetedWins.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
console.log("Vitórias de personagens com dossiê incompleto:");
for (const [name, count] of [...incompleteWins.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
console.log("\n10 personagens mais frequentes:");
for (const [name, count] of ranking.slice(0, 10)) {
  console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
