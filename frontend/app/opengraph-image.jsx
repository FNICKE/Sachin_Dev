import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

// The preview card shown when a link to the site is shared (WhatsApp, LinkedIn, X, Slack…).
// Generated once at build time. Pages with their own cover image use that instead.
export const alt = DEFAULT_OG_IMAGE.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CANVAS = "#f2f0eb";
const INK = "#161513";
const DIM = "#6f6c66";
const BRAND = "#d4420c";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "assets/portrait.png"));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: CANVAS, color: INK, padding: "64px 72px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: DIM, textTransform: "uppercase" }}>
            {`${SITE.role} · ${SITE.shortLocation}`}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 132, lineHeight: 0.95, letterSpacing: -5 }}>Sachin</div>
            <div style={{ display: "flex", fontSize: 132, lineHeight: 0.95, letterSpacing: -5, paddingLeft: 60 }}>
              Rathod<span style={{ color: BRAND }}>.</span>
            </div>
            <div style={{ display: "flex", marginTop: 30, fontSize: 34, color: INK }}>Software Engineer · Web & Mobile Apps</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontSize: 22, color: DIM }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: BRAND, marginRight: 12 }} />
            {`${SITE.availability} · Next.js · React · Node.js · Flutter`}
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", width: 380, height: 502, alignSelf: "center" }}>
          <div
            style={{ display: "flex", position: "absolute", left: 22, top: 22, width: 358, height: 480, borderRadius: 28, background: BRAND }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={photoSrc}
            width={358}
            height={480}
            style={{ position: "absolute", left: 0, top: 0, borderRadius: 28, objectFit: "cover", objectPosition: "50% 18%" }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
