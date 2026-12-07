import { getPosts, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

// /sitemap.xml — every public page plus each project and blog post.
// Regenerates with the content cache; if the API is asleep, the last good copy is served.
const latest = (dates) => {
  const times = dates.map((d) => new Date(d).getTime()).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
};

export default async function sitemap() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);

  const projectsUpdated = latest(projects.map((p) => p.updated));
  // Posts use their publish date: the API's updated_at also changes on every view.
  const postsUpdated = latest(posts.map((p) => p.date));

  const pages = [
    { path: "/", lastModified: latest([projectsUpdated, postsUpdated].filter(Boolean)), priority: 1 },
    { path: "/projects", lastModified: projectsUpdated, priority: 0.9 },
    { path: "/start", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/blog", lastModified: postsUpdated, priority: 0.7 },
    { path: "/skills", priority: 0.5 },
    { path: "/privacy", priority: 0.2 },
  ];

  return [
    ...pages.map(({ path, lastModified, priority }) => ({
      url: absoluteUrl(path),
      ...(lastModified ? { lastModified } : {}),
      priority,
    })),
    ...projects
      .filter((p) => p.slug)
      .map((p) => ({
        url: absoluteUrl(`/projects/${p.slug}`),
        ...(p.updated ? { lastModified: new Date(p.updated) } : {}),
        priority: 0.7,
        ...(p.image ? { images: [p.image] } : {}),
      })),
    ...posts
      .filter((p) => p.slug)
      .map((p) => ({
        url: absoluteUrl(`/blog/${p.slug}`),
        ...(p.date ? { lastModified: new Date(p.date) } : {}),
        priority: 0.6,
        ...(p.cover ? { images: [p.cover] } : {}),
      })),
  ];
}
