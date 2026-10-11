import { test } from "node:test";
import assert from "node:assert/strict";
import { advancePosition, normalizePosition, pilotFamilyLimit, slides } from "./deck-data.ts";

test("partner deck contains a cover plus ten slides", () => {
  assert.equal(slides.length, 11);
});
test("pilot includes up to 20 families", () => {
  assert.equal(pilotFamilyLimit, 20);
});
test("three lives has no advance-triggered reveals and starts before growth", () => {
  assert.equal(slides[2].steps, 0);
});
test("post-traumatic growth has two consecutive click reveals", () => {
  assert.deepEqual(advancePosition({ slide: 3, step: 0 }, 1), { slide: 3, step: 1 });
  assert.deepEqual(advancePosition({ slide: 3, step: 1 }, 1), { slide: 3, step: 2 });
  assert.deepEqual(advancePosition({ slide: 3, step: 2 }, 1), { slide: 4, step: 0 });
});
test("evidence findings reveal one per click", () => {
  assert.equal(slides[4].steps, 3);
  assert.deepEqual(advancePosition({ slide: 4, step: 2 }, 1), { slide: 4, step: 3 });
});
test("hypothesis reveals across three clicks", () => {
  assert.equal(slides[6].steps, 3);
  assert.deepEqual(advancePosition({ slide: 6, step: 3 }, 1), { slide: 7, step: 0 });
});
test("backwards navigation restores final reveal and shared positions are bounded", () => {
  assert.deepEqual(advancePosition({ slide: 4, step: 0 }, -1), { slide: 3, step: 2 });
  assert.deepEqual(normalizePosition(100, 100), { slide: 10, step: 0 });
});