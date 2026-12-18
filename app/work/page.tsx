import { Cinema } from "@/components/site/cinema";
import { socialMeta, FEED_ALTERNATE } from "@/lib/seo";
const title = "Selected work";
const description =
  "Explore Kshitij Pandey’s physics videos, gravitation research, AI products and growth work.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/work", types: FEED_ALTERNATE },
  ...socialMeta({ path: "/work", title, description }),
};
export default function Work() {
  return <Cinema page="Work" />;
}
