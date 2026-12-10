import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Instrument_Sans, JetBrains_Mono, Inter, Outfit } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import ThemeProvider from "@/components/site/ThemeProvider";
import { SITE } from "@/lib/site";
import { DEFAULT_OG_IMAGE, HOME_DESCRIPTION, HOME_TITLE, KEYWORDS, SITE_URL } from "@/lib/seo";

// Public site fonts
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--nf-serif",
  display: "swap",
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--nf-sans", display: "swap" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--nf-mono",
  display: "swap",
});

// Admin panel fonts — declared here but not preloaded, so public pages never download them.
const adminSans = Inter({ subsets: ["latin"], variable: "--nf-admin-sans", preload: false, display: "swap" });
const adminDisplay = Outfit({ subsets: ["latin"], variable: "--nf-admin-display", preload: false, display: "swap" });

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

// Defaults for every page. Public pages set their own title, description,
// canonical URL and Open Graph block through pageMetadata() in lib/seo.js.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s — ${SITE.name}`,
  },
  description: HOME_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: `${SITE_URL}/about` }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  // index/follow is the default, so it isn't repeated here (that would clash with
  // the automatic noindex on 404 pages). This only allows large previews/snippets.
  robots: {
    googleBot: {
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0b" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${mono.variable} ${adminSans.variable} ${adminDisplay.variable}`}
    >
      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
