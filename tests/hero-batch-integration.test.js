import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildNarrativeProfile, dimensionEvidenceWeight } from "../public/narrative-matching.js";

const [catalogText, batchText] = await Promise.all([
  readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"),
  readFile(new URL("../research/hero-dossiers-001.json", import.meta.url), "utf8")
]);
const catalog = JSON.parse(catalogText);
const batch = JSON.parse(batchText);
const dims = catalog.dimensionKeys;
const ids = catalog.profiles.map(profile => String(profile.apiId));
const byId = new Map(catalog.profiles.map(profile => [String(profile.apiId), profile]));

test("catálogo narrativo integrado não contém IDs duplicados", () => {
  assert.equal(new Set(ids).size, ids.length);
});

test("as 50 identidades selecionadas do lote 001 estão no catálogo com oito dimensões", () => {
  assert.equal(batch.profiles.length, 50);
  for (const profile of batch.profiles) {
    const integrated = byId.get(String(profile.apiId));
    assert.ok(integrated, `ID ausente: ${profile.apiId} / ${profile.name}`);
    assert.ok(dims.every(key => Number.isFinite(integrated.dimensions?.[key]?.score)), `Dimensões incompletas: ${profile.name}`);
    assert.equal(integrated.profileEstimation?.method, "interpretive-estimate");
    assert.equal(integrated.continuityStatus, "source-review-pending");
  }
});

test("todos os 138 perfis têm oito dimensões numéricas entre 0 e 100", () => {
  assert.equal(catalog.profiles.length, 138);
  for (const profile of catalog.profiles) {
    for (const key of dims) {
      const score = profile.dimensions?.[key]?.score;
      assert.ok(Number.isFinite(score), `${profile.apiId} ${profile.name}: ${key}`);
      assert.ok(score >= 0 && score <= 100);
    }
  }
});

test("104 perfis novos estão rotulados como estimativas e recebem peso reduzido", () => {
  const estimated = catalog.profiles.filter(profile => profile.profileEstimation?.method === "interpretive-estimate");
  assert.equal(estimated.length, 104);
  for (const profile of estimated) {
    for (const key of dims) {
      const dimension = profile.dimensions[key];
      assert.equal(dimension.method, "interpretive-estimate");
      assert.equal(dimension.confidence, "low");
      assert.equal(dimension.evidenceLevel, "ESTIMATE");
      assert.equal(dimensionEvidenceWeight(dimension), 0.25);
      assert.equal(Array.isArray(dimension.sources), false);
    }
  }
});

test("perfis estimados entram no comparador sem fingir que têm fontes externas", () => {
  const profile = catalog.profiles.find(item => item.profileEstimation?.method === "interpretive-estimate");
  const built = buildNarrativeProfile(profile);
  assert.equal(built.validDimensionCount, 8);
  assert.ok(Object.values(built.dimensions).every(dimension => dimension.weight === 0.25));
});

test("os 34 perfis previamente pontuados foram preservados", () => {
  const legacy = catalog.profiles.filter(profile => profile.profileEstimation?.method !== "interpretive-estimate");
  assert.equal(legacy.length, 34);
  assert.ok(legacy.every(profile => dims.every(key => Number.isFinite(profile.dimensions[key]?.score))));
});

test("metadados deixam explícito que a base continua pendente de validação narrativa", () => {
  assert.equal(catalog.integration?.batch, "hero-dossiers-001");
  assert.equal(catalog.integration?.status, "integrated-estimated-pending-evidence-validation");
  assert.equal(catalog.profileEstimationPolicy?.userAuthorized, true);
  assert.equal(catalog.profileEstimationPolicy?.status, "unvalidated-estimates");
});


test("a seleção editorial principal está separada do filtro de alinhamento da API", async () => {
  const selection = JSON.parse(await readFile(new URL("../research/hero-eligibility-snapshot-001.json", import.meta.url), "utf8"));
  assert.equal(selection.selectedHeroCount, 141);
  assert.equal(selection.availableHeroCount, 75);
  assert.equal(selection.missingHeroProfileCount, 66);
  assert.equal(selection.selectedHeroIds.length, 141);
  assert.equal(new Set(selection.selectedHeroIds).size, 141);
  assert.ok(selection.availableHeroIds.every(id => selection.selectedHeroIds.includes(id) && byId.has(String(id))));
  assert.equal(selection.availableHeroIds.length + selection.missingHeroProfileIds.length, selection.selectedHeroIds.length);
});
