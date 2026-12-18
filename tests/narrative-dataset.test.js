import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildNarrativeProfile } from "../public/narrative-matching.js";

const dataset = JSON.parse(await readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"));

test("dataset contém os oito lotes e IDs sem duplicação", () => {
  assert.equal(dataset.profiles.length, 400);
  const ids = dataset.profiles.map(profile => profile.apiId);
  assert.equal(new Set(ids).size, ids.length);
});

test("somente perfis com pelo menos três dimensões sustentadas são elegíveis", () => {
  const eligible = dataset.profiles.map(profile => buildNarrativeProfile(profile)).filter(profile => profile.continuityEligible && profile.validDimensionCount >= 3);
  assert.equal(eligible.length, 75);
  for (const profile of eligible) {
    assert.ok(Object.keys(profile.dimensions).length >= 3);
    for (const dimension of Object.values(profile.dimensions)) {
      assert.ok(Number.isFinite(dimension.score));
      assert.notEqual(dimension.confidence, "very-low");
      assert.ok(dimension.sources?.some(url => /^https?:\/\//i.test(url)));
      assert.doesNotMatch(dimension.rationale, /placeholder|não há evidência|nenhuma evidência/i);
    }
  }
});

test("os quatro patches recentes permanecem parciais e não são promovidos ao ranking", () => {
  const expected = { "8": "coragem", "28": "empatia", "145": "coragem", "150": "coragem" };
  for (const [id, key] of Object.entries(expected)) {
    const profile = dataset.profiles.find(item => item.apiId === id);
    assert.ok(profile, `perfil ${id} deve existir`);
    assert.deepEqual(Object.keys(profile.dimensions), [key]);
  }
});
