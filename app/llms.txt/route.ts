import { getSiteUrl, siteDescription } from "@/src/shared/config/site";

export function GET() {
  const origin = getSiteUrl();
  const home = new URL("/", origin).toString();
  const waitlist = new URL("/#waitlist", origin).toString();
  const privacy = new URL("/privacy", origin).toString();
  const sitemap = new URL("/sitemap.xml", origin).toString();

  const body = `# Sona

> ${siteDescription}

Sona VoiceOS is an AI layer on top of your Mac screen. Just talk: it looks at your screen when you ask and remembers your context and decisions. It works anywhere on your Mac.

Hold a key to dictate when you only need text. Sona's dictation learns your voice, your words, and your terms.

Early access is a waitlist. On December 23, Sona emails access. That access is 14 days of full use, free, and does not require a credit card. The email is used only to send access and product updates. Feedback goes straight to the team.

## Pages

- [Home](${home}): An AI layer on top of your screen
- [Early access](${waitlist}): Join the waitlist
- [Privacy Policy](${privacy}): How Sona Voice OS handles personal data on sonavoiceos.com and the waitlist

## Who it's for

- [Founders](${home}): Check your work against your decisions, reply to investors in seconds, and turn what you say into tasks and reminders
- [Managers](${home}): Catch mismatches before they ship, know where things stand, and turn a meeting into action in one sentence
- [Creators](${home}): Circle something on screen and say what you need, turn inspiration into ideas, and find files by asking

## Optional

- [Sitemap](${sitemap}): URLs on this site
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
