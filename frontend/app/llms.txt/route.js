import { getPosts, getProjects } from "@/lib/content";
import { BRIEF, formatRupees } from "@/lib/brief";
import { FAQS } from "@/lib/faq";
import { absoluteUrl } from "@/lib/seo";
import { SERVICES, SITE } from "@/lib/site";

// /llms.txt — a plain-text summary of the site for AI assistants (https://llmstxt.org).
// Rebuilt from the same content as the pages, so it never goes stale.
export const revalidate = 3600;

const link = (title, path, note) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;

export async function GET() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Role: ${SITE.role}`,
    `- Location: ${SITE.location} (works remotely with clients anywhere)`,
    `- Availability: ${SITE.availability}`,
    `- Email: ${SITE.email}`,
    `- Phone / WhatsApp: ${SITE.phone}`,
    ...SITE.socials.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- **${s.title}** — ${s.text} (${s.examples})`),
    "",
    "## Typical prices (INR)",
    "",
    ...BRIEF.types.map(
      (t) =>
        `- ${t.label} (${t.hint}): ${formatRupees(t.price[0])}–${formatRupees(t.price[1])}, about ${t.weeks[0]}–${t.weeks[1]} weeks`,
    ),
    `- Instant estimate: ${absoluteUrl("/start")}`,
    "",
    "## Key pages",
    "",
    link("Home", "/", "overview, services, FAQ"),
    link("Work", "/projects", "portfolio of client and personal projects"),
    link("About", "/about", "background, education and how I work"),
    link("Skills", "/skills", "tech stack"),
    link("Blog", "/blog", "web development tutorials"),
    link("Start a project", "/start", "cost calculator and project brief"),
    link("Contact", "/contact", "WhatsApp, email, phone and contact form"),
  ];

  if (projects.length) {
    lines.push("", "## Projects", "", ...projects.map((p) => link(p.title, `/projects/${p.slug}`, [p.shortDesc, p.tech.join(", ")].filter(Boolean).join(" — "))));
  }
  if (posts.length) {
    lines.push("", "## Blog posts", "", ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)));
  }

  lines.push("", "## FAQ", "", ...FAQS.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]));

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
