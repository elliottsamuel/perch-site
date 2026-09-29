import diagnosis from "@/assets/journey-diagnosis.jpg";
import testing from "@/assets/journey-testing.jpg";
import hospital from "@/assets/journey-hospital.jpg";
import waiting from "@/assets/journey-waiting.jpg";
import perch from "@/assets/journey-perch.jpg";
import recovery from "@/assets/journey-recovery.jpg";
import home from "@/assets/journey-home.jpg";

export type Moment = {
  id: string;
  date: string;
  title: string;
  line: string;
  moment: number;
  baseline: number;
  image: string;
  imageAlt: string;
  callout?: string;
  phone?: boolean;
  color?: boolean;
};

export const moments: Moment[] = [
  {
    id: "diagnosis", date: "APR 03, 2025", title: "Diagnosis",
    line: "The day everything changed.", moment: 9.5, baseline: 5,
    image: diagnosis, imageAlt: "A parent and child walking through a hospital corridor",
  },
  {
    id: "testing", date: "APR 04, 2025", title: "More answers, more questions",
    line: "Scans and tests begin to give the care team a clearer picture.", moment: 9, baseline: 5.6,
    image: testing, imageAlt: "A parent holding a child’s hand beside a picture book",
  },
  {
    id: "admission", date: "APR 07, 2025", title: "Hospital admission",
    line: "A room, a wristband, a new routine.", moment: 8.5, baseline: 6,
    image: hospital, imageAlt: "A parent seated beside a child’s hospital bed",
  },
  {
    id: "more-tests", date: "APR 18, 2025", title: "The waiting",
    line: "Each new result seems to bring another question.", moment: 8.2, baseline: 6.8,
    image: waiting, imageAlt: "A parent waiting by a hospital window",
  },
  {
    id: "surgery", date: "MAY 12, 2025", title: "Surgery",
    line: "Hours in a waiting room that will not end.", moment: 10, baseline: 7.6,
    image: waiting, imageAlt: "An empty hospital waiting room in afternoon light",
  },
  {
    id: "treatment", date: "JUL 09, 2025", title: "The long middle",
    line: "Appointments, treatments, and the ordinary life that has to keep going around them.", moment: 8.4, baseline: 7.8,
    image: hospital, imageAlt: "A quiet hospital room with a parent beside the bed",
  },
  {
    id: "perch-arrives", date: "SEP 03, 2025", title: "Perch arrives",
    line: "The family is given a phone number. For the first time in months, there is a place to pause.",
    moment: 7.5, baseline: 7.5, image: perch, imageAlt: "A small bird perched in spring leaves",
    phone: true, color: true,
  },
  {
    id: "guilt", date: "OCT 01, 2025", title: "Guilt",
    line: "She hadn’t realized how much guilt she’d been carrying. She started seeing a therapist.",
    moment: 6, baseline: 6.2, image: perch, imageAlt: "A bird resting on a sunlit branch",
    callout: "Baseline turning for the first time", color: true,
  },
  {
    id: "difficult-scan", date: "DEC 12, 2025", title: "A difficult scan result",
    line: "The news they had been bracing for.", moment: 9.5, baseline: 6.5,
    image: testing, imageAlt: "A parent and child holding hands",
    callout: "Baseline holding steadier", color: true,
  },
  {
    id: "emotions", date: "JAN 21, 2026", title: "Navigating Difficult Emotions",
    line: "Months of anxiety and worry finally had somewhere to go.",
    moment: 5.5, baseline: 5.2, image: perch, imageAlt: "A bird perched among green leaves",
    callout: "Baseline below its previous low", color: true,
  },
  {
    id: "wellbeing", date: "MAR 05, 2026", title: "General wellbeing",
    line: "Making space for the everyday parts of feeling better.", moment: 5, baseline: 4.6,
    image: home, imageAlt: "A parent and child walking together in morning light", color: true,
  },
  {
    id: "games", date: "MAY 14, 2026", title: "Board games and books",
    line: "With the generous support of a hospital donor, the family receives board games and books designed to bring them closer. Long hours together fill with more laughter.",
    moment: 4, baseline: 3.6, image: recovery, imageAlt: "A family playing a board game together",
    callout: "Baseline at its lowest yet", color: true,
  },
  {
    id: "remission", date: "AUG 03, 2026", title: "Remission",
    line: "Going home. Healing doesn’t end here, but something new can begin.",
    moment: 2.4, baseline: 2.6, image: home, imageAlt: "A parent and child walking together beneath trees",
    color: true,
  },
];
