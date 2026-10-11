export const founderBios = {
  christina: "Christina co-founded Perch after her mother was diagnosed with early-onset dementia. She is a National Board Certified Health & Wellness Coach and former corporate communications executive.",
  elliott: "Elliott co-founded Perch after a 25-year career as a product design leader at companies like Amazon and Tesla, and teaches design at Stanford University.",
};

export const slides = [
  { title: "Perch", chapter: "Welcome", steps: 0, notes: "Giving caregivers a place to land." },
  { title: "Co-founders of Perch", chapter: "Our team", steps: 0, notes: `${founderBios.christina}\n\n${founderBios.elliott}` },
  { title: "Three lives", chapter: "The human experience", steps: 0, notes: "Begin with TRAUMA. Switch to GROWTH to show the other side of each life." },
  { title: "Post-traumatic growth", chapter: "The human experience", steps: 0, notes: "Positive psychological change that comes from struggling with a major life crisis.\n\nShivani Bhojak, mother of a son treated for leukemia at UCLA Mattel Children’s Hospital." },
  { title: "Growth and health: signs point to a link", chapter: "The evidence", steps: 0, notes: "Meta-analysis of 38 studies (2010); Affleck et al., 287 patients (1987); Bower, Kemeny, Taylor & Fahey, UCLA (1998)" },
  { title: "An environment that fosters growth", chapter: "The evidence", steps: 0, notes: "Researchers have consistently found the same attributes in people who experience post-traumatic growth. No single one appears to be required. People draw on different combinations." },
  { title: "What if growth can be cultivated?", chapter: "Our hypothesis", steps: 0, notes: "If we help caregivers cultivate these qualities, are they more likely to grow? And if caregivers grow, do the people they care for do better? This is the core hypothesis behind Perch." },
  { title: "How a parent is doing shapes how their child is doing", chapter: "The caregiver", steps: 0, notes: "Bakula ... Mullins, Journal of Pediatric Psychology (2019); Zhou et al., JAMA Pediatrics (2024); AARP & National Alliance for Caregiving, Caregiving in the U.S. (2025)" },
  { title: "Perch: an intervention for caregivers", chapter: "The program", steps: 0, notes: "Built on Christina’s work and informed by the latest research in pediatric psychology, caregiver well-being and post-traumatic growth." },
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
