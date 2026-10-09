import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { getSponsorshipContent } from "./sponsorship-content.server";

describe("sponsorship commitments from the supplied PDF", () => {
  const content = getSponsorshipContent();
  const items = content.groups.flatMap(group => group.items);
  const prices = [
    ["Full Program Naming", 100000, 250000],
    ["Pilot Founding Sponsor", 25000, 65000],
    ["Wellness Content Library", 20000, 35000],
    ["Sleep Support", 8000, 12000],
    ["Outcomes & Evidence", 12000, 18000],
    ["Platform & Technology", 50000, 100000],
    ["Clinical Research Slot", 8000, 15000],
    ["Sponsor a Family", 650, 650],
  ] as const;
  for (const [title, min, max] of prices) {
    it(`${title} preserves its gift amount`, () => {
      const item = items.find(item => item.title === title);
      assert.ok(item);
      assert.equal(item.min, min);
      assert.equal(item.max, max);
      const formatted = min === max ? `$${min.toLocaleString("en-US")}` : `$${min.toLocaleString("en-US")}–$${max.toLocaleString("en-US")}`;
      assert.equal(item.amount, formatted);
    });
  }
  it("limits research partnerships to three", () => assert.equal(content.maxPartners, 3));
  it("limits pilot family sponsorships to twenty families", () => assert.equal(content.maxPilotFamilies, 20));
  it("requires approved registered trials and opt-in, without unsolicited outreach", () => {
    assert.ok(content.notes[2]?.includes("IRB-approved trial registered on ClinicalTrials.gov"));
    assert.ok(content.notes[2]?.includes("Families opt in"));
    assert.ok(content.notes[2]?.includes("no unsolicited outreach"));
    assert.ok(content.notes[2]?.includes("no two partners may represent the same therapeutic area"));
  });
  it("keeps families unidentified to sponsors and donor information private", () => {
    assert.ok(content.privacy.includes("Families are not identified to sponsors"));
    assert.ok(content.privacy.includes("No donor information is shared with families"));
  });
});