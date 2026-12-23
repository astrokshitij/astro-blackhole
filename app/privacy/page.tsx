import type { Metadata } from "next";
import { socialMeta, FEED_ALTERNATE } from "@/lib/seo";
import { SITE } from "@/lib/content";

const title = "Privacy";
const description =
  "What astrokshitij.com collects, what it does not, and how to ask about it.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy", types: FEED_ALTERNATE },
  ...socialMeta({ path: "/privacy", title, description }),
};

const NOTES = [
  {
    title: "When you write to me",
    body: "The contact form and the question box on the home page open an email in your own mail app. This website does not store what you type. If you send the email, I receive your address and your message, and I use them to reply.",
  },
  {
    title: "Visitor statistics",
    body: "I use Google Analytics to see which pages people read. It sets cookies and collects things like the pages you open, your type of device and your rough location. You can block it with your browser settings, an ad blocker or Google’s opt-out add-on, and the site will still work.",
  },
  {
    title: "Hosting",
    body: "The site runs on Vercel, which processes technical details such as IP addresses to deliver pages and keep them secure.",
  },
  {
    title: "Links to other sites",
    body: "YouTube, Instagram, LinkedIn, Next Orbit and the journals I link to have their own privacy policies.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="privacy">
      <div className="site-width">
        <div className="max-w-2xl">
          <h1>
            Privacy
          </h1>
          {NOTES.map((note) => (
            <div key={note.title} className="mt-10">
              <h2>{note.title}</h2>
              <p className="body-copy mt-3">{note.body}</p>
            </div>
          ))}
          <div className="mt-10">
            <h2>Questions</h2>
            <p className="body-copy mt-3">
              To ask about your information, or to have an email you sent me
              deleted, write to{" "}
              <a className="text-[#f0b545] underline" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              . Last updated 23 December 2026.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
