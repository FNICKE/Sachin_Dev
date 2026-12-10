import PageHeader from "@/components/site/PageHeader";
import ProjectIndex from "@/components/site/ProjectIndex";
import JsonLd from "@/components/site/JsonLd";
import { getProjects } from "@/lib/content";
import { SCHEMA_IDS, absoluteUrl, breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio: Full Stack Developer Projects",
  description:
    "Software engineer & full stack developer portfolio of Sachin Rathod: websites, online stores, dashboards and mobile apps, with live links and tech stacks.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "CollectionPage",
            name: "Sachin Rathod — Full Stack Developer Portfolio",
            url: absoluteUrl("/projects"),
            about: { "@id": SCHEMA_IDS.person },
            author: { "@id": SCHEMA_IDS.person },
            mainEntity: itemListSchema(projects.map((p) => ({ name: p.title, path: `/projects/${p.slug}` }))),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/projects" },
          ]),
        ]}
      />
      <PageHeader
        label="Index"
        meta={`${projects.filter((p) => p.live).length} live`}
        kicker="Full stack developer portfolio"
        title="Selected"
        italic="work"
        count={projects.length}
        intro="Client websites, web apps, dashboards and mobile apps I've built end to end — front end, back end and database. Most of them are live. Hover a row to preview it, open it for the details."
      />
      <section className="container-site pb-24 md:pb-36">
        <ProjectIndex projects={projects} />
      </section>
    </>
  );
}
