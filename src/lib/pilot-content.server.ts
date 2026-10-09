import christina from "@/assets/christina.jpg.asset.json";
import elliott from "@/assets/elliott.jpg.asset.json";

export function getPilotContent() {
  return {
    title: "UCLA Mattel pilot proposal",
    tagline: "Giving caregivers a place to land",
    institution: "UCLA Mattel Children’s Hospital · 2026",
    preparedLabel: "Prepared for",
    preparedFor: "Kelli Carroll",
    preparedRole: "Director, Chase Child Life Program · UCLA Mattel Children’s Hospital",
    intro: "A co-development engagement to support caregivers through pediatric oncology — with families helping shape Perch as it grows.",
    facts: [
      { value: "Up to 20", label: "participating families" },
      { value: "No cost", label: "to enrolled families" },
      { value: "Co-development", label: "built with family feedback" },
    ],
    navigationLabel: "In this proposal",
    sections: [
      { id: "about", label: "About Perch" },
      { id: "research", label: "The research" },
      { id: "program", label: "The pilot" },
      { id: "value", label: "What UCLA gains" },
      { id: "timeline", label: "Timeline & next step" },
      { id: "team", label: "Team & contact" },
    ],
    about: {
      title: "Support for the emotional journey",
      paragraphs: [
        "Perch is a new company dedicated to helping caregivers navigate the emotional journey of caring for a loved one. In the context of pediatric oncology, that journey is one of the most demanding a parent can face — sustained, unpredictable, and largely invisible to the clinical team whose focus is the child.",
        "The program provides structured audio wellness content designed specifically for the caregiving experience, resources that help families make sense of what they are going through, and connection with others in similar circumstances. All content is developed by a National Board Certified Health and Wellness Coach with training in integrative wellness and lived experience in caregiving.",
      ],
      partnershipTitle: "Families as partners",
      partnership: "The UCLA Mattel pilot is a co-development engagement. Families participate not only as recipients but as partners — their feedback and lived experience will directly shape the Perch platform as it is built toward a scalable product. This is the foundational user experience and research phase of the program.",
      quote: "The evidence is clear: when parents struggle emotionally, their children’s quality of life declines. Perch was built to give caregivers a place to land.",
      scopeTitle: "Wellness, not clinical care",
      scope: "Perch is a wellness program, not a mental health treatment. It does not provide therapy, crisis counseling, or clinical mental health services. Participants whose needs exceed the program’s scope are directed to appropriate clinical resources. Enrollment does not create a clinical relationship between Perch and participating families.",
    },
    research: {
      title: "Caregiver wellbeing matters",
      items: [
        { label: "Parent PTSS", value: "~1 in 4", body: "mothers of children actively in cancer treatment report posttraumatic stress symptoms at clinical levels", source: "Kazak et al., J Clin Oncol, 2005" },
        { label: "Child outcomes", value: "39 studies", body: "confirm that parent psychological distress is significantly and consistently associated with reduced child quality of life in pediatric cancer", source: "Bakula, Mullins et al., J Pediatr Nurs, 2020 (meta-analysis)" },
        { label: "Access to care", value: "Measurable", body: "parent distress creates barriers to care — illness uncertainty in distressed parents predicts reduced treatment engagement and care navigation", source: "Perez, Mullins et al., Psychooncology, 2020" },
      ],
      conclusion: "A 2022 systematic review of 54 randomized controlled trials further found that caregiver engagement with wellbeing programs predicts reduced rehospitalization in serious pediatric illness (Levoy et al., 2022). Caregiver emotional health is not separate from patient outcomes — it is upstream of them.",
    },
    program: {
      title: "A shared plan, with clear responsibilities",
      familyTitle: "What enrolled families receive",
      familyParagraphs: [
        "Families enrolled in the Perch pilot receive access to the full platform for the duration of the pilot, at no cost. This includes structured content designed for the emotional experience of caregiving, connection with other families in similar circumstances, and ongoing support resources.",
        "Their participation involves completing a brief wellbeing assessment at the start and close of the pilot. All data is anonymized and reported in aggregate only.",
      ],
      responsibilities: [
        { title: "What Perch provides", owner: "Perch team", items: ["All program materials: app, postcards, brochures, presentation", "On-site presence for launch week (staff and family orientations)", "Ongoing support resources for enrolled families throughout the pilot", "Pre and post wellbeing assessments", "Aggregate data report and qualitative feedback summary at close"] },
        { title: "What we ask of UCLA", owner: "UCLA Child Life", items: ["Introduction to families who may wish to participate (up to 20)", "A brief staff orientation with the Child Life team", "A room for the participant orientation event", "Child Life team as a point of connection for enrolled families"] },
      ],
      privacyTitle: "Voluntary participation. No clinical data access.",
      privacy: "Participation is voluntary for all families. Perch does not access medical records or clinical data.",
      complianceTitle: "Program evaluation & institutional review",
      compliance: "Wellbeing instruments are used for program evaluation only; data is anonymized and reported in aggregate. This is not a clinical research study. Any institutional review requirements will be confirmed with the UCLA compliance office prior to enrollment.",
    },
    value: {
      title: "A partner for the emotional layer of care",
      groups: [
        { title: "For the institution", items: ["A validated family support resource with no clinical staffing requirement", "Pre and post wellbeing data from enrolled families — suitable for grant reporting and future publication", "Association with an emerging evidence-based model for caregiver wellbeing in pediatric oncology"] },
        { title: "For the Child Life Program", items: ["A concrete resource to offer families who need more support than the clinical team can provide", "A structured partner for the emotional layer of care — reducing burden on Child Life staff", "Pilot outcomes report at close, ready for internal reporting or philanthropic conversations"] },
      ],
      sponsorshipTitle: "Philanthropic opportunities",
      sponsorship: "Naming and sponsorship opportunities are available for donors and foundations, covering everything from individual family access to full program naming. A sponsorship overview is available for philanthropic conversations through UCLA.",
    },
    timeline: {
      title: "From first conversation to pilot close",
      items: [
        { when: "Week 1", what: "Confirm logistics, identify Child Life point of contact, begin family outreach", owners: ["Kelli", "Perch team"] },
        { when: "Week 2", what: "Perch team on-site: staff orientation with Child Life, participant orientation and meet-and-greet for enrolled families", owners: ["Perch team"], note: "On-site" },
        { when: "Following weeks", what: "Families enrolled and active on platform; ongoing support resources available", owners: ["Perch team"] },
        { when: "Pilot close", what: "Post wellbeing assessments; aggregate data report shared with UCLA", owners: ["Perch team"] },
      ],
      askTitle: "One ask: a brief conversation",
      ask: "A brief conversation to confirm logistics, identify the right Child Life contact for family introductions, and explore next steps.",
      agreementTitle: "Before enrollment",
      agreement: "A formal program agreement covering scope, indemnification, data ownership, and exit terms will be in place before any families are enrolled.",
      todoTitle: "To do",
      todo: [{ owner: "Kelli", task: "Confirm logistics and the Child Life contact" }, { owner: "Perch team", task: "Coordinate the conversation and next steps" }],
      contactAction: "Contact the Perch team",
    },
    team: {
      title: "The people behind Perch",
      bios: [
        { name: "Christina Cha Lemberger", photo: christina.url, bio: "National Board Certified Health & Wellness Coach and former Vice President at a publicly held international investment company. Founded Perch after her mother’s diagnosis with early-onset dementia." },
        { name: "Elliott Lemberger", photo: elliott.url, bio: "Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Will be on-site at UCLA Mattel for the pilot launch." },
      ],
      contactLabel: "Contact",
      contactNames: "Christina Cha Lemberger & Elliott Lemberger",
      email: "hello@my-perch.com",
    },
    footer: "Perch — Confidential · October 2026",
    lockLabel: "Lock page",
  };
}