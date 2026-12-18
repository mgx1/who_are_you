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
