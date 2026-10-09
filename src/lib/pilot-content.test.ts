import { describe, it as test } from "node:test";
import { strict as assert } from "node:assert";
import { getPilotContent } from "./pilot-content.server";

describe("uploaded pilot proposal commitments", () => {
  const pilot = getPilotContent();
  test("participation is limited to up to 20 families", () => {
    assert.equal(pilot.facts[0]?.value, "Up to 20");
    assert.ok(pilot.program.responsibilities[1]?.items[0]?.includes("up to 20"));
  });
  test("enrolled families have no-cost access for the pilot duration", () => {
    assert.equal(pilot.facts[1]?.value, "No cost");
    assert.ok(pilot.program.familyParagraphs[0]?.includes("for the duration of the pilot, at no cost"));
  });
  test("enrollment requires a formal agreement beforehand", () => {
    assert.ok(pilot.timeline.agreement.includes("will be in place before any families are enrolled"));
  });
  test("institutional review requirements are confirmed before enrollment", () => {
    assert.ok(pilot.program.compliance.includes("confirmed with the UCLA compliance office prior to enrollment"));
  });
});