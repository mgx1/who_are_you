import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildNarrativeProfile, rankNarrativeProfiles } from "../public/narrative-matching.js";

const dataset = JSON.parse(await readFile(new URL("../public/data/narrative-profiles.json", import.meta.url), "utf8"));
const neutralTraits = {
  estrategia: 50, coragem: 50, ambicao: 50, empatia: 50,
  independencia: 50, controle: 50, lealdade: 50, justica: 50
};

test("dataset contém 400 dossiês e IDs sem duplicação", () => {
  assert.equal(dataset.profiles.length, 400);
  const ids = dataset.profiles.map(profile => profile.apiId);
  assert.equal(new Set(ids).size, ids.length);
});

test("todos os 400 personagens participam do ranking, inclusive dados parciais e continuidades pendentes", () => {
  const profiles = dataset.profiles.map(profile => buildNarrativeProfile(profile));
  const ranked = rankNarrativeProfiles(neutralTraits, profiles);
  assert.equal(profiles.length, 400);
  assert.equal(ranked.length, 400);
  assert.equal(new Set(ranked.map(profile => profile.apiId)).size, 400);
});

test("dimensões sem evidência continuam desconhecidas e não são preenchidas", () => {
  const profiles = dataset.profiles.map(profile => buildNarrativeProfile(profile));
  const noEvidence = profiles.filter(profile => profile.validDimensionCount === 0);
  assert.ok(noEvidence.length > 0);
  for (const profile of noEvidence) {
    assert.deepEqual(profile.dimensions, {});
  }
});

test("os quatro patches recentes preservam exatamente as dimensões pesquisadas", () => {
  const expected = { "8": "coragem", "28": "empatia", "145": "coragem", "150": "coragem" };
  for (const [id, key] of Object.entries(expected)) {
    const profile = dataset.profiles.find(item => item.apiId === id);
    assert.ok(profile, `perfil ${id} deve existir`);
    assert.deepEqual(Object.keys(profile.dimensions), [key]);
  }
});
