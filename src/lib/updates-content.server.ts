import christinaPhoto from "@/assets/christina.jpg.asset.json";
import elliottPhoto from "@/assets/elliott.jpg.asset.json";
export function getBriefingContent() {
/* ───────────── Easy-to-update settings ───────────── */
const MAIN_SITE_URL = "https://my-perch.com";
const CONTACT_EMAIL = "elliottlemberger@gmail.com";
const YOUTUBE_URL = ""; // unlisted YouTube link; shows “Video coming soon” when empty


/* ───────────── Update log (newest first — add a new block on top) ───────────── */
const UPDATES: { date: string; title: string; body: string }[] = [
  {
    date: "October 2, 2026",
    title: "UCLA Mattel pilot: plan and next steps",
    body: "The Perch team is preparing for staff and family orientations at UCLA Mattel on October 13–15. A call with Kelli this week will confirm whether the schedule works or needs to change.",
  },
];

const OVERVIEW =
  "Dear [colleague],\n\nI’d like to tell you about Perch, a company we’ll be working with to support the emotional side of caregiving through a mobile app and support line. Their free pilot with up to 20 families through the Chase Child Life Program won’t access medical records or clinical data.\n\nThe team will be on-site October 13–15 for staff and family orientations. Please join us for a brunch catered by Perch on [date] at [time] to meet Elliott, one of the co-founders, and learn how they hope to support our families.\n\n[insert name]";

const EMAIL_SUBJECT = "Introducing Perch, a pilot for our families";
const emailBody = () => `Dear [colleague],

I’d like to tell you about Perch, a company we’ll be working with through the Chase Child Life Program. Perch is a wellbeing platform for parents and caregivers of children in treatment, offered through a mobile app and support line. It supports the emotional side of caregiving.

The Perch team is running a pilot with up to 20 families, at no cost to families. They hope to learn more about families’ needs and assess the impact of easy access to guided meditations created specifically for caregivers. Perch does not access medical records or clinical data.

They will be on-site October 13–15 for staff and family orientations. We’ll be holding a brunch catered by Perch on [date] at [time]. Please come by to meet Elliott, one of the co-founders, and learn how Perch hopes to support the work we do for our families.

You can learn more here: ${MAIN_SITE_URL}${YOUTUBE_URL ? `\n\nA short video from the founders: ${YOUTUBE_URL}` : ""}

If you know a family who might benefit, please let me know.

Best,
[insert name]`;

const TIMELINE = [
  { when: "This week", what: "Share a time for a call; confirm or adjust the October 13–15 schedule and identify the Child Life point of contact", who: "Kelli: call availability · Kelli + Perch: logistics" },
  { when: "October 13–15", what: "Staff orientation with Child Life; participant orientation and meet-and-greet for enrolled families", who: "Perch: on-site delivery · Child Life: introductions and space", key: true },
  { when: "Following weeks", what: "Families enrolled and active on the platform; ongoing 24/7 support available", who: "Perch: support" },
  { when: "Pilot close", what: "Post wellbeing assessments; aggregate data report shared with UCLA", who: "Perch: assessments and reporting" },
];


return { MAIN_SITE_URL, CONTACT_EMAIL, YOUTUBE_URL, UPDATES, OVERVIEW, EMAIL_SUBJECT, TIMELINE, emailBody: emailBody(), text: ["Perch","UCLA Mattel · Pilot update · October 2, 2026","Preparing for October 13–15","A free pilot for up to 20 families through the Chase Child Life Program. The Perch team plans to be on-site for staff and family orientations.","Please share a time for a call this week.","We’ll confirm whether October 13–15 works or if the schedule needs to change, and coordinate the Child Life contact and launch logistics.","Kelli: Share availability · Perch: Confirm a call time","01 / Overview","The essentials","What’s happening now","A free pilot for up to 20 families through Child Life. Perch plans to visit UCLA Mattel October 13–15.","Kelli: call availability · Perch: launch preparation","What we believe","Our hypothesis: better emotional support for caregivers through a loved one’s treatment may improve clinical outcomes.","The research linking parents’ emotional wellbeing with their children’s quality of life grounds this hypothesis. Our website presents the evidence behind Perch.","Perch is a wellbeing platform for parents and caregivers of children receiving treatment for cancer and other serious diagnoses. Its app and 24/7 phone line offer tools, content, and emotional support through the long middle of complex medical care.","Read the evidence on our website ↗","What this pilot is","Two aims: understand families’ needs and assess the impact of easy access to guided meditations made for caregivers.","Perch: family conversations and impact assessment","Listen to families","Meet families to understand the emotional experience of caregiving and what would genuinely help.","Assess the impact of caregiver meditations","The app offers easy access to an existing library of guided meditations created by Christina Lemberger, a National Board Certified Health & Wellness Coach, specifically for caregivers of loved ones in treatment. The pilot will assess how access to this library affects caregivers’ emotional wellbeing.","Releasing Guilt","Sample meditation from the program","Your browser does not support audio playback.","Participation is voluntary and at no cost to families. Perch does not access medical records or clinical data.","02 / Coordination","Working details","Pilot plan","Perch provides the platform, materials, on-site orientation, support, and reporting. Child Life connects interested families and helps coordinate launch.","Perch: program delivery · UCLA Child Life: introductions and logistics","Perch provides","App, postcards, brochures, and presentation materials","On-site staff and family orientations","24/7 phone support for enrolled families","Pre and post wellbeing assessments","Aggregate data report and qualitative feedback summary","UCLA Child Life provides","Introductions to families who may wish to participate (up to 20)","A brief staff orientation with the Child Life team","Space for the participant orientation","A point of connection for enrolled families","Families receive","Full platform access during the pilot, including structured caregiving content, connection with other families, and 24/7 phone support. Families complete brief wellbeing assessments at the start and close. Data is anonymized and reported only in aggregate.","Timeline","A call this week, on-site orientations October 13–15, ongoing family support, and a closing report.","Kelli + Perch: this week · Perch: launch and follow-through","Assessments","Confirm whether the brief pre and post wellbeing assessments require UCLA review or can proceed as program evaluation.","Kelli + Perch: confirm together","We can adapt the assessments to the appropriate UCLA process, including IRB review if needed. Perch will administer them and share anonymized, aggregate results at the close of the pilot.","Share Perch","A short message, founder video, and ready-to-send email for colleagues.","Kelli: share where useful · Perch: supply materials","Short message","Copy message","Meet the founders","Elliott and Christina introduce Perch","","Video coming soon","Copy video link","Email draft","An introduction for colleagues.","View email draft","The team","Christina and Elliott Lemberger are leading the pilot. Elliott will be on-site for launch.","Perch · Confidential · October 2026","Email draft","×","Subject","Copy email","Open in email app"] as const, bios: [{"name":"Christina Lemberger","photo":"christina","bio":"National Board Certified Health & Wellness Coach and former Vice President at a publicly held international investment company. Founded Perch after her mother’s diagnosis with early-onset dementia."},{"name":"Elliott Lemberger","photo":"elliott","bio":"Former head of design at Tesla. Stanford d.school lecturer. Named inventor on 100+ patents. Will be on-site at UCLA Mattel for the pilot launch."}].map(b => ({...b, photo: b.photo === "christina" ? christinaPhoto.url : elliottPhoto.url})) };
}
