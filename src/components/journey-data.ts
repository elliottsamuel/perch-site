import diagnosis from "@/assets/journey-diagnosis.jpg";
import testing from "@/assets/journey-testing.jpg";
import hospital from "@/assets/journey-hospital.jpg";
import waiting from "@/assets/journey-waiting.jpg";
import surgery from "@/assets/journey-surgery.jpg";
import perch from "@/assets/journey-perch.jpg";
import home from "@/assets/journey-home-family.jpg";
import guilt from "@/assets/journey-guilt-same-mother.jpg";
import emotions from "@/assets/journey-emotions-calm-fixed.jpg";
import games from "@/assets/journey-games-family.jpg";
import wellbeing from "@/assets/journey-yoga-silhouette.jpg";

export type Moment = {
  id: string;
  date: string;
  day: number;
  title: string;
  line: string;
  moment: number;
  baseline: number;
  image: string;
  imageAlt: string;
  callout?: string;
  phone?: boolean;
  color?: boolean;
  presentation?: "poster";
  eyebrow?: string;
};

export const moments: Moment[] = [
  {
    id: "diagnosis", date: "APR 03, 2025", day: 1, title: "Diagnosis",
    line: "The day everything changed.", moment: 9.5, baseline: 5,
    image: diagnosis, imageAlt: "A parent and child walking through a hospital corridor",
  },
  {
    id: "testing", date: "APR 04, 2025", day: 2, title: "More answers, more questions",
    line: "Scans and tests begin to give the care team a clearer picture.", moment: 9, baseline: 5.6,
    image: testing, imageAlt: "A parent holding a child’s hand beside a picture book",
  },
  {
    id: "admission", date: "APR 07, 2025", day: 5, title: "Hospital admission",
    line: "A room, a wristband, a new routine.", moment: 8.5, baseline: 6,
    image: hospital, imageAlt: "A parent seated beside a child’s hospital bed",
  },
  {
    id: "more-tests", date: "APR 18, 2025", day: 16, title: "The waiting",
    line: "Each new result seems to bring another question.", moment: 7.5, baseline: 7.5,
    image: waiting, imageAlt: "A parent waiting by a hospital window",
  },
  {
    id: "surgery", date: "MAY 12, 2025", day: 40, title: "Surgery",
    line: "Hours in a waiting room that never seem to end.", moment: 10, baseline: 7.6,
    image: surgery, imageAlt: "A parent holding a child's toy outside an operating room",
  },
  {
    id: "treatment", date: "JUL 09, 2025", day: 98, title: "The long middle",
    line: "Appointments, treatments, and life outside of illness.", moment: 7.8, baseline: 7.8,
    image: hospital, imageAlt: "A quiet hospital room with a parent beside the bed",
  },
  {
    id: "perch-arrives", date: "SEP 03, 2025", day: 154, title: "Perch arrives",
    line: "The family is given a phone number. For the first time in months, there is a place to pause.",
    moment: 7.2, baseline: 7.5, image: perch, imageAlt: "A small bird perched in spring leaves",
    phone: true, color: true, presentation: "poster",
  },
  {
    id: "guilt", date: "OCT 01, 2025", day: 182, title: "Releasing Guilt",
    line: "The first Perch program gives Mom space to release the guilt she hadn’t realized she was carrying.",
    moment: 5.8, baseline: 6.2, image: emotions, imageAlt: "A mother sits quietly on a bench outside the hospital",
    callout: "Baseline turning for the first time", color: true, presentation: "poster", eyebrow: "The first Perch program",
  },
  {
    id: "difficult-scan", date: "DEC 12, 2025", day: 254, title: "A difficult scan result",
    line: "The news they were afraid of.", moment: 6.3, baseline: 6.5,
    image: testing, imageAlt: "A parent and child holding hands",
    callout: "Baseline holding steadier", color: true,
  },
  {
    id: "emotions", date: "JAN 21, 2026", day: 294, title: "Navigating Difficult Emotions",
    line: "Months of anxiety and worry finally have somewhere to go.",
    moment: 4.8, baseline: 5.2, image: guilt, imageAlt: "A mother sits upright and takes a steady breath by a hospital lounge window",
    callout: "Baseline below its previous low", color: true, presentation: "poster", eyebrow: "The second Perch program",
  },
  {
    id: "games", date: "MAR 05, 2026", day: 337, title: "Board games and books",
    line: "With the generous support of a hospital donor, the family receives a delivery facilitated by Perch: board games and books designed to bring them closer. Long hours together fill with more laughter.",
    moment: 3.3, baseline: 3.6, image: games, imageAlt: "A mother, father, and their smiling daughter playing a board game in a hospital room",
    callout: "Baseline at its lowest yet", color: true, presentation: "poster",
  },
  {
    id: "wellbeing", date: "MAY 14, 2026", day: 407, title: "General wellbeing",
    line: "Making space for the everyday parts of feeling better.", moment: 3.1, baseline: 3.4,
    eyebrow: "The third Perch program",
    image: wellbeing, imageAlt: "A silhouette practicing yoga against a sunset", color: true, presentation: "poster",
  },
  {
    id: "remission", date: "AUG 03, 2026", day: 488, title: "Discharge",
    line: "Going home, stronger together after all they have been through.",
    moment: 2.3, baseline: 2.6, image: home, imageAlt: "A mother, father, and daughter walking hand in hand beneath trees",
    color: true, presentation: "poster",
  },
];
