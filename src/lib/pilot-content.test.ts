import { describe, expect, test } from "bun:test";
import { getPilotContent } from "./pilot-content.server";

describe("uploaded pilot proposal commitments", () => {
  const pilot = getPilotContent();
  test("participation is limited to up to 20 families", () => {
    expect(pilot.facts[0]?.value).toBe("Up to 20");
    expect(pilot.program.responsibilities[1]?.items[0]).toContain("up to 20");
  });
  test("enrolled families have no-cost access for the pilot duration", () => {
    expect(pilot.facts[1]?.value).toBe("No cost");
    expect(pilot.program.familyParagraphs[0]).toContain("for the duration of the pilot, at no cost");
  });
  test("enrollment requires a formal agreement beforehand", () => {
    expect(pilot.timeline.agreement).toContain("will be in place before any families are enrolled");
  });
  test("institutional review requirements are confirmed before enrollment", () => {
    expect(pilot.program.compliance).toContain("confirmed with the UCLA compliance office prior to enrollment");
  });
});