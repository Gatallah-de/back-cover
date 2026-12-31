// Tells search engines and AI crawlers which pages to leave alone.
// They read it at /robots.txt.
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Bots that collect pages for AI. The names without a bot of their own (Google-Extended, Applebot-Extended) don't affect the search. */
const AI = [
  "AI2Bot", "Amazonbot", "anthropic-ai", "Applebot-Extended", "Bytespider", "CCBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "cohere-ai", "Diffbot", "DuckAssistBot", "FacebookBot", "Google-Extended", "GPTBot", "ImagesiftBot", "Meta-ExternalAgent", "Meta-ExternalFetcher",
  "MistralAI-User", "OAI-SearchBot", "omgili", "Perplexity-User", "PerplexityBot", "Timpibot", "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Every person takes a slow request to MusicBrainz, and the addresses with a ? on Explore never end
      { userAgent: "*", allow: "/", disallow: ["/api/", "/person/", "/explore/*?", "/find.json", "/years.json"] },
      { userAgent: AI, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
