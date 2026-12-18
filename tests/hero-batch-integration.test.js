import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [catalogText, batchText] = await Promise.all([
  readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"),
  readFile(new URL("../research/hero-dossiers-001.json", import.meta.url), "utf8")
]);
const catalog = JSON.parse(catalogText);
const batch = JSON.parse(batchText);
const ids = catalog.profiles.map(profile => String(profile.apiId));
const byId = new Map(catalog.profiles.map(profile => [String(profile.apiId), profile]));

test("catálogo narrativo integrado não contém IDs duplicados", () => {
  assert.equal(new Set(ids).size, ids.length);
});

test("as 50 identidades selecionadas do lote 001 estão no catálogo", () => {
  assert.equal(batch.profiles.length, 50);
  for (const profile of batch.profiles) {
    assert.ok(byId.has(String(profile.apiId)), `ID ausente: ${profile.apiId} / ${profile.name}`);
  }
});

test("perfis do lote 001 não recebem notas provisórias como pontuações finais", () => {
  for (const profile of batch.profiles) {
    const integrated = byId.get(String(profile.apiId));
    assert.deepEqual(integrated.dimensions || {}, {}, `Pontuação não validada importada: ${profile.name}`);
    assert.equal(integrated.continuityStatus, "source-review-pending");
    assert.equal(integrated.status, "provisional-placeholder-not-comparable");
  }
});

test("metadados de integração registram a escala e o estado sem pontuação", () => {
  assert.equal(catalog.integration?.batch, "hero-dossiers-001");
  assert.equal(catalog.integration?.status, "integrated-unscored-pending-evidence-validation");
  assert.equal(catalog.integration?.scoringRubric, "research/ESCALA-PONTUACAO-PSICOLOGICA-001.md");
  assert.ok(catalog.generatedFrom.includes("research/ESCALA-PONTUACAO-PSICOLOGICA-001.md"));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildNarrativeProfile, dimensionEvidenceWeight } from "../public/narrative-matching.js";

const catalog = JSON.parse(await readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"));
const dims = catalog.dimensionKeys;

test("todos os perfis têm as oito dimensões preenchidas", () => {
  assert.equal(catalog.profiles.length, 138);
  for (const profile of catalog.profiles) {
    for (const key of dims) {
      assert.ok(Number.isFinite(profile.dimensions?.[key]?.score), `${profile.apiId} ${profile.name}: ${key}`);
      assert.ok(profile.dimensions[key].score >= 0 && profile.dimensions[key].score <= 100);
    }
  }
});

test("estimativas interpretativas são explicitamente identificadas e têm peso reduzido", () => {
  const estimated = catalog.profiles.filter(p => p.profileEstimation?.method === "interpretive-estimate");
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
  const profile = catalog.profiles.find(p => p.profileEstimation?.method === "interpretive-estimate");
  const built = buildNarrativeProfile(profile);
  assert.equal(built.validDimensionCount, 8);
  assert.ok(Object.values(built.dimensions).every(d => d.weight === 0.25));
});

test("os 34 perfis que já tinham notas não foram convertidos em estimativas", () => {
  const legacy = catalog.profiles.filter(p => p.profileEstimation?.method !== "interpretive-estimate");
  assert.equal(legacy.length, 34);
  assert.ok(legacy.every(p => dims.every(k => Number.isFinite(p.dimensions[k]?.score))));
});
