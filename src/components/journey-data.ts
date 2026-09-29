export type Moment = {
  id: string;
  date: string;
  title: string;
  line: string;
  moment: number;
  baseline: number;
  callout?: string;
  phone?: boolean;
  placeholder?: boolean;
};

export const moments: Moment[] = [
  {
    id: "diagnosis",
    date: "Day 1",
    title: "Diagnosis",
    line: "The day everything changed.",
    moment: 9.5,
    baseline: 5,
  },
  {
    id: "admission",
    date: "Day 3",
    title: "Hospital admission",
    line: "A room, a wristband, a new routine.",
    moment: 8.5,
    baseline: 6,
  },
  {
    id: "scans",
    date: "Week 2",
    title: "Scans and tests",
    line: "Waiting becomes its own kind of work.",
    moment: 8,
    baseline: 6.8,
  },
  {
    id: "surgery",
    date: "Week 5",
    title: "Surgery",
    line: "Hours in a waiting room that will not end.",
    moment: 10,
    baseline: 7.6,
  },
  {
    id: "perch-arrives",
    date: "Week 6",
    title: "Perch arrives",
    line: "The family is given a phone number.",
    moment: 7.5,
    baseline: 7.5,
    phone: true,
  },
  {
    id: "guilt",
    date: "Week 7",
    title: "First Perch program: Guilt",
    line: "She hadn't realized how much guilt she'd been carrying. She started seeing a therapist.",
    moment: 6,
    baseline: 6.2,
    callout: "Baseline turning for the first time",
  },
  {
    id: "difficult-scan",
    date: "Month 3",
    title: "A difficult scan result",
    line: "The news they had been bracing for.",
    moment: 9.5,
    baseline: 6.5,
    callout: "Baseline holding steady",
  },
  {
    id: "emotions",
    date: "Month 4",
    title: "Perch program: Navigating Difficult Emotions",
    line: "Months of anxiety and worry finally had somewhere to go.",
    moment: 5.5,
    baseline: 5.2,
    callout: "Baseline below its previous low",
  },
  {
    id: "program-three",
    date: "Month 5",
    title: "Third Perch program",
    line: "Program name and description to come.",
    moment: 5,
    baseline: 4.6,
    placeholder: true,
  },
  {
    id: "games",
    date: "Month 6",
    title: "Board games and books",
    line: "With the generous support of a hospital donor, the family receives board games and books designed to bring them closer. Long hours in the hospital fill with more laughter.",
    moment: 4,
    baseline: 3.6,
    callout: "Baseline at its lowest yet",
  },
  {
    id: "remission",
    date: "Month 9",
    title: "Remission",
    line: "Going home.",
    moment: 2.4,
    baseline: 2.6,
  },
];
