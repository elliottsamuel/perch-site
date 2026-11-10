// Edit question wording here; keys map to database columns.
export const TAKE5_QUESTIONS = [
  { key: "whoYouCareFor", label: "Who do you care for?" },
  { key: "experience", label: "How has the experience been?" },
  { key: "overlooked", label: "What’s often overlooked about caregiving?" },
  { key: "hardWay", label: "What’s hardest about being a caregiver?" },
  { key: "easier", label: "What would make caregiving easier?" },
] as const;
export type Take5Key = (typeof TAKE5_QUESTIONS)[number]["key"];
export type Take5Answers = Record<Take5Key, string>;

const CRISIS = /\b(kill (myself|me)|suicid|end (my|it all)|want to die|wanna die|don'?t want to (live|be here)|harm(ing)? myself|hurt(ing)? myself|no reason to live|better off (dead|without me))/i;
export function looksLikeCrisis(text: string) {
  return CRISIS.test(text);
}
