export const founderBios = {
  christina: "Christina is a National Board Certified Health & Wellness Coach and former corporate communications executive.",
  elliott: "Elliott has led design teams at companies including Amazon and Tesla, and has taught design at Stanford University.",
};

export const slides = [
  { title: "Perch", chapter: "Welcome", steps: 0, notes: "Giving caregivers a place to land." },
  { title: "Co-founders of Perch", chapter: "Our team", steps: 0, notes: `${founderBios.christina}\n\n${founderBios.elliott}` },
  { title: "Any major illness", chapter: "The human experience", steps: 0, notes: "Paul Kalanithi, When Breath Becomes Air." },
  { title: "How a parent is doing shapes how their child is doing", chapter: "The caregiver", steps: 0, notes: "Bakula ... Mullins, Journal of Pediatric Psychology (2019); Zhou et al., JAMA Pediatrics (2024); AARP & National Alliance for Caregiving, Caregiving in the U.S. (2025)" },
  { title: "Perch: an intervention for caregivers", chapter: "The program", steps: 0, notes: "Informed by the latest research in pediatric psychology and caregiver well-being." },
  { title: "A place to land", chapter: "The program", steps: 0, notes: "Perch is built with deep empathy, and years of lived experience with families navigating pediatric illness." },
  { title: "Next steps", chapter: "The pilot", steps: 0, notes: "A pilot with up to 20 families navigating pediatric illness. Families go through a trial of the program and tell us what helped and what’s missing. Help us make Perch great. Build the leading platform for caregivers around the world." },
] as const;

export const pilotFamilyLimit = 20;
export function getSlide(index: number) { return slides[index] ?? slides[0]; }
export type DeckPosition = { slide: number; step: number };
export function normalizePosition(slide: number, step: number): DeckPosition {
  const index = Math.max(0, Math.min(slides.length - 1, Number.isFinite(slide) ? Math.trunc(slide) : 0));
  return { slide: index, step: Math.max(0, Math.min(getSlide(index).steps, Number.isFinite(step) ? Math.trunc(step) : 0)) };
}
export function advancePosition(position: DeckPosition, direction: 1 | -1): DeckPosition {
  const current = normalizePosition(position.slide, position.step);
  if (direction === 1) {
    if (current.step < getSlide(current.slide).steps) return { ...current, step: current.step + 1 };
    return normalizePosition(current.slide + 1, 0);
  }
  if (current.step > 0) return { ...current, step: current.step - 1 };
  const previous = Math.max(0, current.slide - 1);
  return normalizePosition(previous, getSlide(previous).steps);
}
export function tapDirection(x: number, width: number, movement: number, scrollDelta: number): 1 | -1 | null {
  if (width <= 0 || movement > 10 || scrollDelta > 5) return null;
  return x < width / 2 ? -1 : 1;
}
