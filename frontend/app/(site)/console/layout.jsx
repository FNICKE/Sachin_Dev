import { pageMetadata } from "@/lib/seo";

// The console page is a client component, so its metadata lives here.
// Kept out of search results: it's an interactive extra, not content to rank.
export const metadata = pageMetadata({
  title: "Developer Console",
  description: "Explore Sachin Rathod's portfolio through an interactive command-line interface.",
  path: "/console",
  robots: { index: false, follow: true },
});

export default function ConsoleLayout({ children }) {
  return children;
}
