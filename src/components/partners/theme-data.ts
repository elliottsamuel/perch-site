import support from "@/assets/partners/social-support.jpg";
import spirituality from "@/assets/partners/spirituality.jpg";
import reflection from "@/assets/partners/reflection.jpg";
import hope from "@/assets/partners/hope.jpg";
import regulation from "@/assets/partners/regulation.jpg";
import calm from "@/assets/partners/calm.jpg";
import order from "@/assets/partners/order.jpg";
import connection from "@/assets/partners/connection.jpg";
import { moments } from "@/components/journey-data";

export const growthThemes = [
  { title: "Social support", image: support },
  { title: "Faith and spirituality", image: spirituality },
  { title: "Reflection and reframing", image: reflection },
  { title: "Hope and optimism", image: hope },
  { title: "Emotional regulation", image: regulation },
];
export const programThemes = [
  { title: "Calm", image: calm, text: "A place to land and steady yourself when it’s too much." },
  { title: "Order", image: order, text: "The logistics of care, handled, so they’re off your shoulders." },
  { title: "Connection", image: connection, text: "People alongside you, and room to express yourself." },
];
export const landingThemes = [
  { title: "After a hard diagnosis.", moment: "diagnosis" },
  { title: "While a child is in surgery.", moment: "surgery" },
  { title: "Through the long middle of complex care.", moment: "admission" },
].map(theme => ({ title: theme.title, image: moments.find(moment => moment.id === theme.moment)?.image }));