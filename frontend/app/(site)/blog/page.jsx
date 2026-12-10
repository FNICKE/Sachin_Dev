import PageHeader from "@/components/site/PageHeader";
import PostList from "@/components/site/PostList";
import JsonLd from "@/components/site/JsonLd";
import { getPosts } from "@/lib/content";
import { SCHEMA_IDS, absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Web Development Blog & Tutorials",
  description:
    "Practical web development tutorials and notes from real projects — React, Next.js, Node.js, MySQL, Git, Docker and more, by full stack developer Sachin Rathod.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "Blog",
            url: absoluteUrl("/blog"),
            name: `${SITE.name} — Web Development Blog`,
            author: { "@id": SCHEMA_IDS.person },
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title.slice(0, 110),
              url: absoluteUrl(`/blog/${p.slug}`),
              datePublished: p.date || undefined,
            })),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <PageHeader
        label="Blog"
        kicker="Web development blog"
        title="Notes &"
        italic="writing"
        count={posts.length}
        intro="Write-ups from building things — projects, hackathons and what I learned along the way."
      />
      <section className="container-site pb-24 md:pb-36">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <p className="border-t border-line pt-8 text-lg text-dim">The first post is on its way.</p>
        )}
      </section>
    </>
  );
}
