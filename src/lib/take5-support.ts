// Self-kindness, without assuming distress: https://formative.jmir.org/2024/1/e52883
import { looksLikeCrisis } from "./take5-questions";

export function take5Reflection(step: number, answer: string) {
  const text = answer.trim();
  if (looksLikeCrisis(text)) return { kind: "crisis" as const, text: "" };
  if (!text) return null;
  if (step === 0) {
    const relationship = text.toLowerCase().replace(/[.!]+$/, "").replace(/^(my|our)\s+/, "");
    const relatives = ["mother", "mom", "mum", "father", "dad", "parent", "son", "daughter", "child", "children", "wife", "husband", "partner", "sister", "brother", "friend", "grandmother", "grandfather", "parents"];
    const subject = relatives.includes(relationship) ? `As you care for your ${relationship},` : "As you care for someone else,";
    return { kind: "reflection" as const, text: `${subject} your needs matter, too. You don’t have to do everything perfectly for your care to make a difference.` };
  }
  if (step === 1) {
    if (/\b(guilt|guilty|blame|fail|failing|not enough)\b/i.test(text)) return { kind: "reflection" as const, text: "Feeling that you haven’t done enough can weigh heavily. There are things no amount of care can control; they are not a measure of your love or effort." };
    if (/\b(tired|exhausted|overwhelmed|drained|burnt out|burned out)\b/i.test(text)) return { kind: "reflection" as const, text: "The exhaustion you describe deserves care, too. Needing rest or support doesn’t diminish what you give to someone else." };
    if (/\b(good|rewarding|joy|grateful|meaningful|positive)\b/i.test(text) && !/\b(not|isn’t|isn't)\b/i.test(text)) return { kind: "reflection" as const, text: "It’s lovely to hear about what has felt meaningful to you. There’s room for the good moments and the complicated ones, without either having to cancel the other out." };
    return { kind: "reflection" as const, text: "Thank you for letting us into your experience. Whatever this chapter holds, you deserve the same patience and kindness you offer the person you care for." };
  }
  return { kind: "reflection" as const, text: ["", "", "There’s so much in caregiving that others may never see. The parts you’ve shared matter, even when they go unrecognized.", "Your perspective deserves to be heard. You don’t have to make your experience easier for other people to understand before it counts.", "Your needs are worth taking seriously. Support for you is part of caring, not something you have to earn."][step] ?? "Thank you for sharing your experience with us." };
}

