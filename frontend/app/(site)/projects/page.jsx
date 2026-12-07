import PageHeader from "@/components/site/PageHeader";
import ProjectIndex from "@/components/site/ProjectIndex";
import JsonLd from "@/components/site/JsonLd";
import { getProjects } from "@/lib/content";
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Development Portfolio & Case Studies",
  description:
    "Websites, online stores, dashboards and mobile apps built by freelance fullstack developer Sachin Rathod — with live links and the stack behind each project.",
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
            name: "Web development portfolio",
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
        title="Selected"
        italic="work"
        count={projects.length}
        intro="Client sites, products and experiments — most of them live. Hover a row to preview it, open it for the details."
      />
      <section className="container-site pb-24 md:pb-36">
        <ProjectIndex projects={projects} />
      </section>
    </>
  );
}
