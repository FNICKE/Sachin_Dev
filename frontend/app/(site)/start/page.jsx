import PageHeader from "@/components/site/PageHeader";
import ProjectPlanner from "@/components/site/ProjectPlanner";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

// Canonical is /start, so ?type=… links from the home page don't count as separate pages.
export const metadata = pageMetadata({
  title: "Website & App Cost Calculator",
  description: `How much does a website or app cost? Pick what you need, get an instant price and timeline estimate in rupees, and send the brief to ${SITE.name}.`,
  path: "/start",
});

// /start?type=mobile opens the planner with "Mobile app" already picked
// (used by the service links on the home page).
export default async function StartPage({ searchParams }) {
  const { type } = await searchParams;
  return (
    <>
      <PageHeader
        label="Start a project"
        meta="4 quick steps · about a minute"
        title="Plan your"
        italic="project."
        intro="Pick what you need and see a rough price and timeline straight away. Then send me the brief — I usually reply within a day."
      />
      <section className="container-site pb-24 md:pb-36">
        <ProjectPlanner initialType={typeof type === "string" ? type : ""} />
      </section>
    </>
  );
}
