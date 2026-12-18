import test from "node:test";
import assert from "node:assert/strict";
import { buildNarrativeProfile, isUsableDimension, rankNarrativeProfiles } from "../public/narrative-matching.js";

const evidence = (score, confidence = "low", evidenceLevel = "L2", rationale = "Ações narrativas documentadas sustentam esta estimativa.") => ({
  score, confidence, evidenceLevel, rationale, sources: ["https://example.com/source"]
});

test("placeholders 50 não são dimensões válidas", () => {
  assert.equal(isUsableDimension(evidence(50, "very-low", "L3", "Placeholder neutro 50; não há evidência narrativa.")), false);
  assert.equal(isUsableDimension(evidence(72)), true);
});

test("não ranqueia perfil com menos de três dimensões válidas", () => {
  const profile = buildNarrativeProfile({
    apiId: "1", name: "Teste", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(70), coragem: evidence(75) }
  });
  assert.equal(rankNarrativeProfiles({ estrategia: 70, coragem: 75, empatia: 50 }, [profile]).length, 0);
});

test("ranqueia perfil com três dimensões e informa cobertura", () => {
  const profile = buildNarrativeProfile({
    apiId: "2", name: "Perfil A", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(70), coragem: evidence(75), empatia: evidence(50) }
  });
  const ranked = rankNarrativeProfiles({ estrategia: 70, coragem: 75, empatia: 50 }, [profile]);
  assert.equal(ranked.length, 1);
  assert.equal(ranked[0].coverage, 3);
  assert.equal(ranked[0].score, 100);
});

test("dimensões ausentes não entram no denominador", () => {
  const profile = buildNarrativeProfile({
    apiId: "3", name: "Perfil B", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(80), coragem: evidence(80), empatia: evidence(80) }
  });
  const ranked = rankNarrativeProfiles({ estrategia: 80, coragem: 80, empatia: 80, justica: 0 }, [profile]);
  assert.equal(ranked[0].score, 100);
  assert.equal(ranked[0].coverage, 3);
});

test("powerstats e alinhamento não são lidos pelo adaptador narrativo", () => {
  const profile = buildNarrativeProfile({
    apiId: "4", name: "Perfil C", sources: ["https://example.com/source"],
    powerstats: { intelligence: 0, strength: 0 }, alignment: "bad",
    dimensions: { estrategia: evidence(60), coragem: evidence(60), empatia: evidence(60) }
  });
  const ranked = rankNarrativeProfiles({ estrategia: 60, coragem: 60, empatia: 60 }, [profile]);
  assert.equal(ranked[0].score, 100);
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

test("continuidade não delimitada não entra no ranking", () => {
  const profile = buildNarrativeProfile({
    apiId: "7", name: "Ambíguo", continuityStatus: "needs-delimitation",
    sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(70), coragem: evidence(75), empatia: evidence(50) }
  });
  assert.equal(profile.continuityEligible, false);
  assert.equal(rankNarrativeProfiles({ estrategia: 70, coragem: 75, empatia: 50 }, [profile]).length, 0);
});

test("cobertura não dá bônus nem penalidade quando a afinidade empata", () => {
  const three = buildNarrativeProfile({
    apiId: "8", name: "A - três dimensões", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60), coragem: evidence(60), empatia: evidence(60) }
  });
  const four = buildNarrativeProfile({
    apiId: "9", name: "B - quatro dimensões", sources: ["https://example.com/source"],
    dimensions: { estrategia: evidence(60), coragem: evidence(60), empatia: evidence(60), justica: evidence(60) }
  });
  const ranked = rankNarrativeProfiles({ estrategia: 60, coragem: 60, empatia: 60, justica: 60 }, [four, three]);
  assert.equal(ranked[0].name, "A - três dimensões");
  assert.equal(ranked[0].score, ranked[1].score);
});
