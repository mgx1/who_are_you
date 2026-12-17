import { dimensions, questions } from "../public/quiz-data.js";

const API_URL = process.env.CATALOG_URL || "https://who-are-you.<sua-conta>.workers.dev/api/characters/catalog";
const RUNS = Math.max(1000, Math.min(250000, Number(process.env.SIM_RUNS || 50000)));

const average = values => values.reduce((sum, value) => sum + value, 0) / values.length;
function statValue(stats, key) {
  const raw = stats?.[key];
  if (raw === null || raw === undefined || raw === "" || raw === "null") return 50;
  const value = Number(raw);
  return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 50;
}
function apiToProfile(character) {
  const p = character.powerstats || {};
  const alignment = String(character.alignment || "neutral").toLowerCase();
  const good = alignment === "good", bad = alignment === "bad";
  const intelligence = statValue(p, "intelligence");
  const strength = statValue(p, "strength");
  const speed = statValue(p, "speed");
  const durability = statValue(p, "durability");
  const power = statValue(p, "power");
  const combat = statValue(p, "combat");
  const moral = good ? 78 : bad ? 22 : 50;
  return {
    id: String(character.id), name: character.name,
    v: {
      estrategia: Math.round(intelligence * .75 + combat * .25),
      coragem: Math.round(strength * .25 + durability * .35 + combat * .40),
      ambicao: Math.round(power * .40 + strength * .30 + intelligence * .30),
      empatia: moral,
      independencia: Math.round(speed * .40 + power * .35 + combat * .25),
      controle: Math.round(intelligence * .45 + combat * .30 + durability * .25),
      lealdade: good ? 72 : bad ? 28 : 50,
      justica: good ? 82 : bad ? 18 : 50
    }
  };
}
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
    return [d, 100 / (1 + Math.exp(-z))];
  }));
}
function seededRandom(seed = 20261217) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const response = await fetch(API_URL, { signal: AbortSignal.timeout(30000) });
if (!response.ok) throw new Error(`Catálogo respondeu HTTP ${response.status}. Confira CATALOG_URL e tente novamente.`);
const payload = await response.json();
if (!Array.isArray(payload.characters) || payload.characters.length < 500 || !payload.characters.some(c => Number(c.id) === 731)) {
  throw new Error(`Catálogo inválido: recebi ${payload.characters?.length || 0} registros; esperava pelo menos 500 registros e o ID 731.`);
}
const characters = payload.characters.map(apiToProfile);
const stats = questionStats();
const random = seededRandom();
const wins = new Map();
const topScores = [];

for (let run = 0; run < RUNS; run++) {
  const traits = getTraits(random, stats);
  let winner = null, bestScore = -1;
  for (const character of characters) {
    let distance = 0;
    for (const d of dimensions) {
      const delta = (traits[d] - character.v[d]) / 25;
      distance += delta * delta;
    }
    const score = 100 * Math.exp(-0.5 * distance / dimensions.length);
    if (score > bestScore) { bestScore = score; winner = character; }
  }
  wins.set(winner.name, (wins.get(winner.name) || 0) + 1);
  topScores.push(bestScore);
}

const ranking = [...wins.entries()].sort((a, b) => b[1] - a[1]);
const total = name => ranking.filter(([n]) => n === name).reduce((sum, [, count]) => sum + count, 0);
const top3Share = ranking.slice(0, 3).reduce((sum, [, count]) => sum + count, 0) / RUNS * 100;
topScores.sort((a, b) => a - b);
const percentile = p => topScores[Math.floor((topScores.length - 1) * p)];
console.log(`Catálogo recebido: ${characters.length} personagens`);
console.log(`Simulações: ${RUNS.toLocaleString("pt-BR")}`);
console.log(`Personagens diferentes que venceram ao menos uma vez: ${ranking.length}`);
console.log(`Concentração dos 3 resultados mais frequentes: ${top3Share.toFixed(2)}%`);
console.log(`Índice de similaridade: P10 ${percentile(.10).toFixed(1)} | mediana ${percentile(.50).toFixed(1)} | P90 ${percentile(.90).toFixed(1)}`);
console.log("\n10 personagens mais frequentes em respostas aleatórias:");
for (const [name, count] of ranking.slice(0, 10)) {
  console.log(`${name}: ${(count / RUNS * 100).toFixed(2)}%`);
}
