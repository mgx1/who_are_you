import test from "node:test";
import assert from "node:assert/strict";
import { buildNarrativeProfile, isUsableDimension, normalizeTargetedTrait, rankNarrativeProfiles, selectFairTopN, topNInclusionProbability } from "../public/narrative-matching.js";

const evidence = (score, confidence = "low", evidenceLevel = "L2", rationale = "Ações narrativas documentadas sustentam esta estimativa.") => ({
  score, confidence, evidenceLevel, rationale, sources: ["https://example.com/source"]
});
const traits = {
  estrategia: 50, coragem: 50, ambicao: 50, empatia: 50,
  independencia: 50, controle: 50, lealdade: 50, justica: 50
};

test("placeholders 50 não são dimensões válidas", () => {
  assert.equal(isUsableDimension(evidence(50, "very-low", "L3", "Placeholder neutro 50; não há evidência narrativa.")), false);
  assert.equal(isUsableDimension(evidence(72)), true);
});

test("perfil com menos de três dimensões continua participando do ranking", () => {
  const profile = buildNarrativeProfile({
    apiId: "1", name: "Parcial", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(70), coragem: evidence(75) }
  });
  const ranked = rankNarrativeProfiles(traits, [profile]);
  assert.equal(ranked.length, 1);
  assert.equal(ranked[0].coverage, 2);
});

test("afinidade bruta usa apenas dimensões com evidência e informa cobertura", () => {
  const profile = buildNarrativeProfile({
    apiId: "2", name: "Perfil A", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(50), coragem: evidence(50), empatia: evidence(50) }
  });
  const ranked = rankNarrativeProfiles(traits, [profile]);
  assert.equal(ranked.length, 1);
  assert.equal(ranked[0].coverage, 3);
  assert.equal(ranked[0].rawAffinity, 100);
  assert.equal(ranked[0].score, 100);
});

test("ausência de dimensão não entra no cálculo da distância", () => {
  const profile = buildNarrativeProfile({
    apiId: "3", name: "Perfil B", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(50), coragem: evidence(50), empatia: evidence(50) }
  });
  const changedUnknown = { ...traits, justica: 0 };
  const ranked = rankNarrativeProfiles(changedUnknown, [profile]);
  assert.equal(ranked[0].rawAffinity, 100);
  assert.equal(ranked[0].coverage, 3);
});

test("powerstats e alinhamento não são lidos pelo adaptador narrativo", () => {
  const profile = buildNarrativeProfile({
    apiId: "4", name: "Perfil C", sources: ["https://example.com/source"],
    powerstats: { intelligence: 0, strength: 0 }, alignment: "bad",
    dimensions: { estrategia: evidence(50), coragem: evidence(50), empatia: evidence(50) }
  });
  const ranked = rankNarrativeProfiles(traits, [profile]);
  assert.equal(ranked[0].rawAffinity, 100);
});

test("confiança baixa e evidência L3 recebem peso menor que L1", () => {
  const low = buildNarrativeProfile({
    apiId: "5", name: "Low", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60, "low", "L3"), coragem: evidence(60, "low", "L3"), empatia: evidence(60, "low", "L3") }
  });
  const high = buildNarrativeProfile({
    apiId: "6", name: "High", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60, "high", "L1"), coragem: evidence(60, "high", "L1"), empatia: evidence(60, "high", "L1") }
  });
  assert.ok(high.dimensions.estrategia.weight > low.dimensions.estrategia.weight);
});

test("continuidades pendentes permanecem no ranking com status visível", () => {
  const profile = buildNarrativeProfile({
    apiId: "7", name: "Ambíguo", continuityStatus: "needs-delimitation",
    sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(70), coragem: evidence(75), empatia: evidence(50) }
  });
  const ranked = rankNarrativeProfiles(traits, [profile]);
  assert.equal(profile.continuityEligible, false);
  assert.equal(ranked.length, 1);
  assert.equal(ranked[0].name, "Ambíguo");
});

test("perfil sem evidência participa com a afinidade neutra da população, sem pontuação inventada", () => {
  const supportedA = buildNarrativeProfile({
    apiId: "8", name: "A", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(50)]))
  });
  const supportedB = buildNarrativeProfile({
    apiId: "9", name: "B", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(100)]))
  });
  const unknown = buildNarrativeProfile({ apiId: "10", name: "Sem evidência", dimensions: {} });
  const ranked = rankNarrativeProfiles(traits, [supportedA, supportedB, unknown]);
  const unknownResult = ranked.find(item => item.apiId === "10");
  assert.equal(unknownResult.coverage, 0);
  assert.equal(unknownResult.rawAffinity, null);
  assert.equal(unknownResult.score, unknownResult.neutralBaseline);
  assert.ok(Math.abs(unknownResult.score - ((100 + 13.53352832366127) / 2)) < 1e-9);
});

test("cobertura parcial continua competitiva sem receber a mesma confiança de um perfil completo", () => {
  const complete = buildNarrativeProfile({
    apiId: "11", name: "Completo", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(50)]))
  });
  const partial = buildNarrativeProfile({
    apiId: "12", name: "Parcial", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(50) }
  });
  const mismatch = buildNarrativeProfile({
    apiId: "13", name: "Desalinhado", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(0)]))
  });
  const ranked = rankNarrativeProfiles(traits, [complete, partial, mismatch]);
  const partialResult = ranked.find(item => item.apiId === "12");
  assert.ok(partialResult.score < partialResult.rawAffinity);
  assert.ok(partialResult.score > partialResult.neutralBaseline);
  assert.ok(partialResult.coverageFactor < 1);
  assert.ok(partialResult.coverageFactor > 0.25);
  assert.ok(partialResult.coverageFactor < 1);
  assert.ok(ranked.find(item => item.apiId === "11").score > partialResult.score);
});

test("empate numérico dá oportunidade ao perfil documentado com menor cobertura", () => {
  const three = buildNarrativeProfile({
    apiId: "14", name: "A - três dimensões", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60), coragem: evidence(60), empatia: evidence(60) }
  });
  const four = buildNarrativeProfile({
    apiId: "15", name: "B - quatro dimensões", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60), coragem: evidence(60), empatia: evidence(60), justica: evidence(60) }
  });
  const ranked = rankNarrativeProfiles(traits, [three, four]);
  assert.ok(Math.abs(ranked[0].score - ranked[1].score) < 1e-9);
  assert.equal(ranked[0].coverage, 3);
});


test("os 400 perfis permanecem no ranking e os sem evidência não recebem traços inventados", () => {
  const profiles = Array.from({ length: 400 }, (_, index) => buildNarrativeProfile({
    apiId: String(index + 1),
    name: `Personagem ${index + 1}`,
    sources: index % 2 ? ["https://example.com/source"] : [],
    dimensions: index % 5 === 0
      ? { estrategia: evidence(70) }
      : index % 5 === 1
        ? Object.fromEntries(Object.keys(traits).map(key => [key, evidence(50)]))
        : {}
  }));
  const ranked = rankNarrativeProfiles(traits, profiles);
  assert.equal(ranked.length, 400);
  const unknown = ranked.filter(item => item.coverage === 0);
  assert.ok(unknown.length > 0);
  assert.ok(unknown.every(item => item.rawAffinity === null));
  assert.ok(unknown.every(item => Object.keys(item.dimensions).length === 0));
  assert.ok(unknown.every(item => item.score === item.neutralBaseline));
});

test("perfis incompletos usam traços das perguntas especiais e perfis completos usam o perfil original", () => {
  const partial = buildNarrativeProfile({
    apiId: "21", name: "Parcial", sources: ["https://example.com/source"],
    dimensions: { coragem: evidence(80) }
  });
  const complete = buildNarrativeProfile({
    apiId: "22", name: "Completo", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(80)]))
  });
  const partialTraits = { ...traits, coragem: 80 };
  const ranked = rankNarrativeProfiles(traits, [partial, complete], { partialUserTraits: partialTraits });
  assert.equal(ranked.find(item => item.apiId === "21").comparisonMode, "starred-questions");
  assert.equal(ranked.find(item => item.apiId === "22").comparisonMode, "original-questions");
  assert.equal(ranked.find(item => item.apiId === "21").shared[0].value, 80);
  assert.equal(ranked.find(item => item.apiId === "21").shared[0].gap, 0);
});


test("perfis-alvo usam traços derivados das perguntas específicas sem afetar os demais", () => {
  const adam = buildNarrativeProfile({
    apiId: "8", name: "Adam Strange", sources: ["https://example.com/source"],
    dimensions: { coragem: evidence(80) }
  });
  const animal = buildNarrativeProfile({
    apiId: "28", name: "Animal Man", sources: ["https://example.com/source"],
    dimensions: { empatia: evidence(80) }
  });
  const ordinary = buildNarrativeProfile({
    apiId: "999", name: "Outro perfil", sources: ["https://example.com/source"],
    dimensions: { coragem: evidence(80) }
  });
  const base = { ...traits, coragem: 20, empatia: 20 };
  const byProfile = { "8": { ...base, coragem: 90 }, "28": { ...base, empatia: 90 } };
  const ranked = rankNarrativeProfiles(traits, [adam, animal, ordinary], {
    partialUserTraits: base,
    partialUserTraitsByProfile: byProfile
  });
  assert.equal(ranked.find(item => item.apiId === "8").comparisonMode, "character-targeted-questions");
  assert.equal(ranked.find(item => item.apiId === "28").comparisonMode, "character-targeted-questions");
  assert.equal(ranked.find(item => item.apiId === "999").comparisonMode, "starred-questions");
  assert.equal(ranked.find(item => item.apiId === "8").shared[0].value, 90);
  assert.equal(ranked.find(item => item.apiId === "28").shared[0].value, 90);
  assert.ok(Math.abs(ranked.find(item => item.apiId === "8").coverageFactor - (0.25 + 0.75 * Math.sqrt(1 / 8))) < 1e-9);
  assert.ok(Math.abs(ranked.find(item => item.apiId === "28").coverageFactor - (0.25 + 0.75 * Math.sqrt(1 / 8))) < 1e-9);
});


test("perguntas direcionadas nunca recebem influência inferior ao piso de 50%", () => {
  const wideTraits = { ...traits, ...Object.fromEntries(Array.from({ length: 24 }, (_, i) => [`extra_${i}`, 50])) };
  const profile = buildNarrativeProfile({
    apiId: "wide-target", name: "Alvo", sources: ["https://example.com/source"],
    dimensions: { coragem: evidence(80) }
  });
  const ranked = rankNarrativeProfiles(wideTraits, [profile], {
    partialUserTraitsByProfile: { "wide-target": { ...wideTraits, coragem: 80 } }
  });
  assert.equal(ranked[0].comparisonMode, "character-targeted-questions");
  assert.equal(ranked[0].coverageFactor, 0.5);
});

test("aproximar uma dimensão do perfil não reduz sua afinidade bruta", () => {
  const profile = buildNarrativeProfile({
    apiId: "mono", name: "Monotônico", sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(80)]))
  });
  const farther = rankNarrativeProfiles({ ...traits, coragem: 10 }, [profile])[0];
  const closer = rankNarrativeProfiles({ ...traits, coragem: 70 }, [profile])[0];
  assert.ok(closer.rawAffinity > farther.rawAffinity);
  assert.ok(closer.score > farther.score);
});

test("ordem de entrada dos perfis não altera ranking sem empates", () => {
  const profiles = [
    buildNarrativeProfile({ apiId: "a", name: "A", sources: ["https://example.com/source"], dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(90)])) }),
    buildNarrativeProfile({ apiId: "b", name: "B", sources: ["https://example.com/source"], dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(50)])) }),
    buildNarrativeProfile({ apiId: "c", name: "C", sources: ["https://example.com/source"], dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(10)])) })
  ];
  const first = rankNarrativeProfiles(traits, profiles).map(item => item.apiId);
  const reversed = rankNarrativeProfiles(traits, [...profiles].reverse()).map(item => item.apiId);
  assert.deepEqual(first, reversed);
});

test("empates exatos são resolvidos deterministicamente pelo nome e ID", () => {
  const profiles = ["Zeta", "Alpha"].map(name => buildNarrativeProfile({
    apiId: name, name, sources: ["https://example.com/source"],
    dimensions: Object.fromEntries(Object.keys(traits).map(key => [key, evidence(50)]))
  }));
  assert.equal(rankNarrativeProfiles(traits, profiles)[0].name, "Alpha");
  assert.equal(rankNarrativeProfiles(traits, [...profiles].reverse())[0].name, "Alpha");
});

test("normalização das perguntas direcionadas usa escala comparável de 0 a 100", () => {
  const q1 = { a: [["mínimo", { coragem: 0 }], ["médio", { coragem: 1 }], ["máximo", { coragem: 3 }]] };
  const q2 = { a: [["mínimo", { coragem: 0 }], ["médio", { coragem: 2 }], ["máximo", { coragem: 4 }]] };
  assert.equal(normalizeTargetedTrait([q1], [0], "coragem"), 0);
  assert.equal(normalizeTargetedTrait([q1], [2], "coragem"), 100);
  assert.equal(normalizeTargetedTrait([q1, q2], [0, 0], "coragem"), 0);
  assert.equal(normalizeTargetedTrait([q1, q2], [2, 2], "coragem"), 100);
  assert.equal(normalizeTargetedTrait([q1, q2], [2, 0], "coragem"), 43);
});


test("top 10 mantém quatro melhores compatibilidades e garante pelo menos 1% de exposição aos 400 perfis", () => {
  const ranked = Array.from({ length: 400 }, (_, index) => ({
    apiId: String(index + 1), name: `Personagem ${index + 1}`, score: 100 - index
  }));
  const selected = selectFairTopN(ranked, { topN: 10, relevanceSlots: 4, random: () => 0.5 });
  assert.equal(selected.length, 10);
  assert.deepEqual(selected.slice(0, 4).map(item => item.apiId), ["1", "2", "3", "4"]);
  assert.equal(new Set(selected.map(item => item.apiId)).size, 10);
  assert.ok(selected.slice(0, 4).every(item => item.selectionReason === "compatibility"));
  assert.ok(selected.slice(4).every(item => item.selectionReason === "discovery"));
  assert.equal(topNInclusionProbability(400, 4, 6, 0), 1);
  assert.ok(topNInclusionProbability(400, 4, 6, 4) >= 0.01);
  assert.ok(Math.abs(topNInclusionProbability(400, 4, 6, 4) - 6 / 396) < 1e-12);
});

test("top 10 explora sem repetição e inclui todos os perfis como candidatos possíveis", () => {
  const ranked = Array.from({ length: 400 }, (_, index) => ({ apiId: String(index), score: 400 - index }));
  let seed = 20261218;
  const random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  const appearances = new Map(ranked.map(item => [item.apiId, 0]));
  for (let run = 0; run < 10000; run++) {
    const selected = selectFairTopN(ranked, { topN: 10, relevanceSlots: 4, random });
    assert.equal(new Set(selected.map(item => item.apiId)).size, 10);
    for (const item of selected) appearances.set(item.apiId, appearances.get(item.apiId) + 1);
  }
  assert.ok(ranked.every(item => appearances.get(item.apiId) > 0));
  assert.ok(ranked.slice(4).every(item => appearances.get(item.apiId) / 10000 >= 0.01));
});
