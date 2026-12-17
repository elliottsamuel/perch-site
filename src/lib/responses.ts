import { TAKE5_QUESTIONS, type Take5Key } from "./take5-questions";

// Client-safe shaping of saved survey rows for the private responses page.
export const RESPONSE_COLUMNS: Record<Take5Key, "who_you_care_for" | "experience" | "overlooked" | "hard_way" | "easier"> = {
  whoYouCareFor: "who_you_care_for",
  experience: "experience",
  overlooked: "overlooked",
  hardWay: "hard_way",
  easier: "easier",
};

export type ResponseRow = {
  id: string;
  created_at: string;
  completed_at: string | null;
  who_you_care_for: string | null;
  who_you_care_for_summary: string | null;
  experience: string | null;
  overlooked: string | null;
  hard_way: string | null;
  easier: string | null;
  stay_connected: boolean | null;
  wants_copy: boolean;
  name: string | null;
  email: string | null;
  phone: string | null;
  preferred_method: string | null;
  preferred_time: string | null;
};

export type SurveyResponse = {
  id: string;
  number: number;
  label: string;
  date: string;
  completed: boolean;
  answers: Record<Take5Key, string>;
  /** Short label for who they care for: the team's summary, or their own words until one is written. */
  caresFor: string;
  stayConnected: boolean;
  wantsCopy: boolean;
  name: string | null;
  email: string | null;
  phone: string | null;
  method: string | null;
  time: string | null;
};

/** Drops rows with no answers, numbers people oldest-first, returns newest first. */
export function shapeResponses(rows: ResponseRow[]): SurveyResponse[] {
  const shaped = rows
    .map((row) => {
      const answers = Object.fromEntries(
        TAKE5_QUESTIONS.map((q) => [q.key, (row[RESPONSE_COLUMNS[q.key]] ?? "").trim()]),
      ) as Record<Take5Key, string>;
      return { row, answers };
    })
    .filter(({ answers }) => Object.values(answers).some(Boolean))
    .sort((a, b) => a.row.created_at.localeCompare(b.row.created_at))
    .map(({ row, answers }, index): SurveyResponse => {
      const name = row.name?.trim() || null;
      return {
        id: row.id,
        number: index + 1,
        label: name ?? `Respondent ${index + 1}`,
        date: row.completed_at ?? row.created_at,
        completed: Boolean(row.completed_at),
        answers,
        caresFor: row.who_you_care_for_summary?.trim() || answers.whoYouCareFor,
        stayConnected: Boolean(row.stay_connected),
        wantsCopy: row.wants_copy,
        name,
        email: row.email,
        phone: row.phone,
        method: row.preferred_method,
        time: row.preferred_time,
      };
    });
  return shaped.reverse();
}

/** Next person, in the given direction, who answered this question (wraps around). */
export function stepToAnswer(list: SurveyResponse[], fromId: string, key: Take5Key, direction: 1 | -1): string | null {
  const start = list.findIndex((r) => r.id === fromId);
  if (start < 0) return null;
  for (let i = 1; i <= list.length; i++) {
    const candidate = list[(start + direction * i + list.length * i) % list.length];
    if (candidate && candidate.id !== fromId && candidate.answers[key]) return candidate.id;
  }
  return null;
}

// The three totals at the top of the page; each opens the list of people it counts.
export const RESPONSE_GROUPS = [
  { key: "responses", label: "Responses", file: "perch-survey-responses.csv" },
  { key: "finished", label: "Finished", file: "perch-survey-finished.csv" },
  { key: "connected", label: "Want to stay connected", file: "perch-survey-stay-connected.csv" },
] as const;
export type ResponseGroup = (typeof RESPONSE_GROUPS)[number]["key"];

export function groupResponses(list: SurveyResponse[], group: ResponseGroup): SurveyResponse[] {
  if (group === "finished") return list.filter((r) => r.completed);
  if (group === "connected") return list.filter((r) => r.stayConnected);
  return list;
}

// Quotes every cell and disarms values a spreadsheet would run as a formula.
const csvCell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

/** Spreadsheet of the given people: answers plus any contact details they shared. */
export function responsesCsv(list: SurveyResponse[], formatDate: (iso: string) => string): string {
  const header = ["Name", "Date", "Finished", ...TAKE5_QUESTIONS.map((q) => q.label), "Wants to stay connected", "Wants a copy", "Email", "Phone", "Prefers", "Best time"];
  const rows = list.map((r) => [
    r.label, formatDate(r.date), r.completed ? "Yes" : "No",
    ...TAKE5_QUESTIONS.map((q) => r.answers[q.key]),
    r.stayConnected ? "Yes" : "No", r.wantsCopy ? "Yes" : "No", r.email ?? "", r.phone ?? "", r.method ?? "", r.time ?? "",
  ]);
  return [header, ...rows].map((cells) => cells.map(csvCell).join(",")).join("\r\n");
}
