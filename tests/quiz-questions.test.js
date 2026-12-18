import test from "node:test";
import assert from "node:assert/strict";
import { dimensions, questions } from "../public/quiz-data.js";

test("quiz contém 50 perguntas originais e exatamente 40 especiais intercaladas", () => {
  assert.equal(questions.length, 90);
  const starred = questions.filter(question => question.star === true);
  assert.equal(starred.length, 40);
  assert.equal(questions.filter(question => !question.star).length, 50);
  assert.ok(questions.some((question, index) => question.star && index > 0 && !questions[index - 1].star));
  assert.ok(questions.some((question, index) => question.star && index < questions.length - 1 && !questions[index + 1].star));
});

test("todas as perguntas têm quatro alternativas e pontuam apenas dimensões válidas", () => {
  for (const question of questions) {
    assert.ok(question.q && question.q.length > 15);
    assert.equal(question.a.length, 4);
    for (const [label, scores] of question.a) {
      assert.ok(label.length > 5);
      assert.ok(Object.keys(scores).length >= 2);
      for (const [dimension, value] of Object.entries(scores)) {
        assert.ok(dimensions.includes(dimension), `dimensão inválida: ${dimension}`);
        assert.ok(Number.isFinite(value));
        assert.ok(value >= -3 && value <= 3);
      }
    }
  }
});

test("as 40 perguntas especiais cobrem as oito dimensões e têm foco declarado", () => {
  const starred = questions.filter(question => question.star);
  const focuses = new Set(starred.map(question => question.focus));
  assert.deepEqual([...focuses].sort(), [...dimensions].sort());
  for (const question of starred) {
    assert.ok(dimensions.includes(question.focus));
  }
});

test("perguntas especiais estão distribuídas pelo questionário, não agrupadas no final", () => {
  const positions = questions.map((question, index) => question.star ? index : -1).filter(index => index >= 0);
  assert.ok(positions[0] < 3);
  assert.ok(positions.at(-1) > 80);
  const gaps = positions.slice(1).map((position, index) => position - positions[index]);
  assert.ok(gaps.every(gap => gap >= 2 && gap <= 3));
});


test("cinco perguntas específicas refinam somente os quatro perfis incompletos pretendidos", () => {
  const targeted = questions.filter(question => Array.isArray(question.targetProfiles));
  assert.equal(targeted.length, 5);
  assert.deepEqual(
    [...new Set(targeted.flatMap(question => question.targetProfiles))].sort(),
    ["145", "150", "28", "8"]
  );
  assert.equal(targeted.filter(question => question.focus === "coragem").length, 3);
  assert.equal(targeted.filter(question => question.focus === "empatia").length, 2);
  assert.ok(targeted.every(question => question.targetProfiles.length === 1 && ["8", "28", "145", "150"].includes(question.targetProfiles[0])));
  assert.equal(targeted.filter(question => question.targetProfiles[0] === "8").length, 1);
  assert.equal(targeted.filter(question => question.targetProfiles[0] === "145").length, 1);
  assert.equal(targeted.filter(question => question.targetProfiles[0] === "150").length, 1);
  assert.equal(targeted.filter(question => question.targetProfiles[0] === "28").length, 2);
});
