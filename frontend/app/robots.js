import { absoluteUrl } from "@/lib/seo";

// /robots.txt — everything public is open to search engines and AI assistants
// (so the site can be cited in ChatGPT, Claude, Perplexity, Gemini and Copilot answers).
// Only the admin panel is kept out.
const PRIVATE = ["/admin"];

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "MistralAI-User",
  "Meta-ExternalAgent",
  "Amazonbot",
  // Common Crawl — the open web dataset most language models learn from.
  "CCBot",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
