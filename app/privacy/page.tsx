import type { Metadata } from "next";
import { PrivacyPolicy } from "@/src/pages/privacyPolicy";

const title = "Privacy Policy | Sona";
const description =
  "How Sona Voice OS handles your personal data when you visit sonavoiceos.com and join the Sona waitlist.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title,
    description,
    url: "/privacy",
  },
  twitter: {
    title,
    description,
  },
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
