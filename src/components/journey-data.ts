import diagnosis from "@/assets/journey-diagnosis.jpg";
import testing from "@/assets/journey-testing.jpg";
import hospital from "@/assets/journey-hospital.jpg";
import waiting from "@/assets/journey-waiting.jpg";
import surgery from "@/assets/journey-surgery.jpg";
import home from "@/assets/journey-home-family.jpg";
import perch from "@/assets/journey-perch.jpg";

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
    line: "Each new result brings another question.", moment: 7.5, baseline: 7.5,
    image: waiting, imageAlt: "A parent waiting by a hospital window",
  },
  {
    id: "surgery", date: "MAY 12, 2025", day: 40, title: "Surgery",
    line: "Hours in a waiting room that never seem to end.", moment: 10, baseline: 7.6,
    image: surgery, imageAlt: "A parent holding a child's toy outside an operating room",
  },
  {
    id: "treatment", date: "JUL 09, 2025", day: 98, title: "The long middle",
    line: "Appointments, treatments, and a life that doesn't stop because of illness.", moment: 7.8, baseline: 7.8,
    image: hospital, imageAlt: "A quiet hospital room with a parent beside the bed",
  },
  {
    id: "promising-result", date: "DEC 12, 2025", day: 254, title: "A promising test result.",
    line: "The family breathes a sigh of relief.", moment: 6.3, baseline: 6.5,
    image: testing, imageAlt: "A parent and child holding hands",
    color: true,
  },
  {
    id: "remission", date: "AUG 03, 2026", day: 488, title: "What if?",
    line: "If better support was available for caregivers navigating the emotional journey of complex medical care, what might that make possible?\n\nHow might family experiences—and even clinical outcomes—be improved?",
    moment: 2.3, baseline: 2.6, image: home, imageAlt: "A mother, father, and daughter walking hand in hand beneath trees",
    color: true, presentation: "poster",
  },
  {
    id: "perch-arrives", date: "SEP 03, 2025", day: 154, title: "A Place to Land",
    line: "Perch helps caregivers, and their families, navigate the emotional journey of long-term medical care via a mobile app and 24/7 toll-free support line.",
    moment: 7.2, baseline: 7.5, image: perch, imageAlt: "A small bird perched in spring leaves",
    phone: true, color: true, presentation: "poster",
  },
];
