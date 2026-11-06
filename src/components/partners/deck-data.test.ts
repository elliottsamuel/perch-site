import { test } from "node:test";
import assert from "node:assert/strict";
import { advancePosition, normalizePosition, pilotFamilyLimit, slides, tapDirection } from "./deck-data.ts";

test("partner deck contains a cover plus six slides", () => { assert.equal(slides.length, 7); });
test("pilot includes up to 20 families", () => { assert.equal(pilotFamilyLimit, 20); });
test("navigation advances slide by slide and is bounded", () => {
  assert.deepEqual(advancePosition({ slide: 2, step: 0 }, 1), { slide: 3, step: 0 });
  assert.deepEqual(advancePosition({ slide: 3, step: 0 }, -1), { slide: 2, step: 0 });
  assert.deepEqual(normalizePosition(100, 100), { slide: 6, step: 0 });
});
test("left half taps go back", () => { assert.equal(tapDirection(40, 393, 0, 0), -1); });
test("right half taps advance", () => { assert.equal(tapDirection(350, 393, 0, 0), 1); });
test("scrolling or dragging never advances", () => { assert.equal(tapDirection(350,393,30,0),null); assert.equal(tapDirection(350,393,0,100),null); });
