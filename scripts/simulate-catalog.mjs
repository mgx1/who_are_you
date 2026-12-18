import { readFile } from "node:fs/promises";
import { dimensions, questions } from "../public/quiz-data.js";
import { MIN_COMMON_DIMENSIONS, buildNarrativeProfile, rankNarrativeProfiles } from "../public/narrative-matching.js";

const RUNS = Math.max(1000, Math.min(250000, Number(process.env.SIM_RUNS || 50000)));
const average = values => values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function questionStats() {
  return Object.fromEntries(dimensions.map(d => {
    let mean = 0, variance = 0;
    for (const q of questions) {
      const values = q.a.map(a => Number(a[1][d] || 0));
      const m = average(values);
      mean += m;
      variance += average(values.map(v => (v - m) ** 2));
    }
    return [d, { mean, sd: Math.sqrt(variance) || 1 }];
  }));
}

function getTraits(random, stats) {
  const raw = Object.fromEntries(dimensions.map(d => [d, 0]));
  for (const q of questions) {
    const answer = q.a[Math.floor(random() * q.a.length)];
    for (const [dimension, value] of Object.entries(answer[1])) raw[dimension] += value;
  }
  return Object.fromEntries(dimensions.map(d => {
    const z = (raw[d] - stats[d].mean) / stats[d].sd;
    return [d, Math.round(100 / (1 + Math.exp(-z)))];
  }));
}

function seededRandom(seed = 20261217) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const profileData = JSON.parse(await readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"));
if (!Array.isArray(profileData.profiles)) throw new Error("Dataset de perfis narrativos inválido.");
const characters = profileData.profiles.map(profile => buildNarrativeProfile(profile));
const eligibleCharacters = characters.filter(profile => profile.continuityEligible && profile.validDimensionCount >= MIN_COMMON_DIMENSIONS);
const pendingContinuity = characters.filter(profile => !profile.continuityEligible).length;
const insufficientEvidence = characters.filter(profile => profile.continuityEligible && profile.validDimensionCount < MIN_COMMON_DIMENSIONS).length;
if (eligibleCharacters.length < 3) throw new Error("Nenhum conjunto suficiente de perfis narrativos elegíveis.");

const stats = questionStats();
const random = seededRandom();
const wins = new Map();
const coverageCounts = new Map();
const topScores = [];

for (let run = 0; run < RUNS; run++) {
  const traits = getTraits(random, stats);
  const ranking = rankNarrativeProfiles(traits, characters, MIN_COMMON_DIMENSIONS);
  const winner = ranking[0];
  if (!winner) continue;
  wins.set(winner.name, (wins.get(winner.name) || 0) + 1);
  coverageCounts.set(winner.coverage, (coverageCounts.get(winner.coverage) || 0) + 1);
  topScores.push(winner.score);
}

const ranking = [...wins.entries()].sort((a, b) => b[1] - a[1]);
const top3Share = ranking.slice(0, 3).reduce((sum, [, count]) => sum + count, 0) / RUNS * 100;
topScores.sort((a, b) => a - b);
const percentile = p => topScores[Math.floor((topScores.length - 1) * p)];
console.log("Simulação offline: sem depender da API de catálogo ou de imagens.");
console.log(`Dossiês narrativos: ${profileData.profiles.length}`);
console.log(`Perfis carregados no teste: ${characters.length}`);
console.log(`Elegíveis para ranking: ${eligibleCharacters.length}`);
console.log(`Excluídos por continuidade pendente: ${pendingContinuity}`);
console.log(`Excluídos por evidência insuficiente: ${insufficientEvidence}`);
console.log(`Simulações: ${RUNS.toLocaleString("pt-BR")}`);
console.log(`Personagens diferentes que venceram ao menos uma vez: ${ranking.length}`);
console.log(`Concentração dos 3 resultados mais frequentes: ${top3Share.toFixed(2)}%`);
console.log(`Afinidade estimada: P10 ${percentile(.10).toFixed(1)} | mediana ${percentile(.50).toFixed(1)} | P90 ${percentile(.90).toFixed(1)}`);
console.log("Cobertura dos resultados vencedores:");
for (const [coverage, count] of [...coverageCounts.entries()].sort((a, b) => a[0] - b[0])) {
  console.log(`${coverage}/8 dimensões: ${(count / RUNS * 100).toFixed(2)}%`);
}
console.log("\n10 personagens mais frequentes em respostas aleatórias:");
for (const [name, count] of ranking.slice(0, 10)) {
  console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
