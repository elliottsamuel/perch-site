import { describe, expect, it } from "vitest";
import { shapeResponses, stepToAnswer, type ResponseRow } from "./responses";

const row = (id: string, created: string, extra: Partial<ResponseRow> = {}): ResponseRow => ({
  id, created_at: created, completed_at: null, who_you_care_for: null, experience: null, overlooked: null, hard_way: null, easier: null,
  stay_connected: null, wants_copy: false, name: null, email: null, phone: null, preferred_method: null, preferred_time: null, ...extra,
});

describe("survey responses", () => {
  const list = shapeResponses([
    row("a", "2026-01-01T00:00:00Z", { who_you_care_for: "My mother", easier: "Sleep" }),
    row("blank", "2026-01-02T00:00:00Z"),
    row("b", "2026-01-03T00:00:00Z", { who_you_care_for: "My son", name: "Jane", completed_at: "2026-01-03T01:00:00Z" }),
    row("c", "2026-01-04T00:00:00Z", { easier: "More time" }),
  ]);

  it("leaves out empty submissions and shows the newest first", () => {
    expect(list.map((r) => r.id)).toEqual(["c", "b", "a"]);
  });

  it("names people by their name, or by a stable number when anonymous", () => {
    expect(list.map((r) => r.label)).toEqual(["Respondent 3", "Jane", "Respondent 1"]);
  });

  it("shifts one question to the next person who actually answered it", () => {
    expect(stepToAnswer(list, "c", "easier", 1)).toBe("a");
    expect(stepToAnswer(list, "a", "easier", 1)).toBe("c");
    expect(stepToAnswer(list, "b", "whoYouCareFor", -1)).toBe("a");
    expect(stepToAnswer(list, "a", "experience", 1)).toBeNull();
  });
});
