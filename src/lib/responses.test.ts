import { describe, expect, it } from "vitest";
import { groupResponses, responsesCsv, shapeResponses, stepToAnswer, type ResponseRow } from "./responses";

const row = (id: string, created: string, extra: Partial<ResponseRow> = {}): ResponseRow => ({
  id, created_at: created, completed_at: null, who_you_care_for: null, who_you_care_for_summary: null, experience: null, overlooked: null, hard_way: null, easier: null,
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

  it("labels who someone cares for with the short summary, or their own words until one is written", () => {
    const [withSummary, without] = shapeResponses([
      row("s", "2026-02-02T00:00:00Z", { who_you_care_for: "My husband after he had a stroke. He had aphasia.", who_you_care_for_summary: "Husband (stroke)" }),
      row("n", "2026-02-01T00:00:00Z", { who_you_care_for: "My father" }),
    ]);
    expect(withSummary?.caresFor).toBe("Husband (stroke)");
    expect(withSummary?.answers.whoYouCareFor).toBe("My husband after he had a stroke. He had aphasia.");
    expect(without?.caresFor).toBe("My father");
  });

  it("shifts one question to the next person who actually answered it", () => {
    expect(stepToAnswer(list, "c", "easier", 1)).toBe("a");
    expect(stepToAnswer(list, "a", "easier", 1)).toBe("c");
    expect(stepToAnswer(list, "b", "whoYouCareFor", -1)).toBe("a");
    expect(stepToAnswer(list, "a", "experience", 1)).toBeNull();
  });
  it("lists the people behind each total", () => {
    const people = shapeResponses([
      row("a", "2026-01-01T00:00:00Z", { easier: "Sleep" }),
      row("b", "2026-01-02T00:00:00Z", { easier: "Help", completed_at: "2026-01-02T01:00:00Z" }),
      row("c", "2026-01-03T00:00:00Z", { easier: "Time", completed_at: "2026-01-03T01:00:00Z", stay_connected: true }),
    ]);
    expect(groupResponses(people, "responses").map((r) => r.id)).toEqual(["c", "b", "a"]);
    expect(groupResponses(people, "finished").map((r) => r.id)).toEqual(["c", "b"]);
    expect(groupResponses(people, "connected").map((r) => r.id)).toEqual(["c"]);
  });

  it("downloads one row per person with answers and contact details", () => {
    const people = shapeResponses([
      row("a", "2026-01-01T00:00:00Z", { who_you_care_for: 'My "mom", mostly', easier: "=SUM(A1)", name: "Jane", email: "jane@example.com", stay_connected: true }),
    ]);
    const lines = responsesCsv(people, () => "Jan 1, 2026").split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain('"Jane","Jan 1, 2026","No","My ""mom"", mostly"');
    expect(lines[1]).toContain(`"'=SUM(A1)"`);
    expect(lines[1]).toContain('"jane@example.com"');
  });
});
