---
name: verify
description: Build, run and observe the portfolio site (Next.js) to verify a change — pages, metadata/JSON-LD, robots/llms.txt, OG image and screenshots.
---

# Verify the portfolio frontend

## Build & run against real data
`.env.local` points the API at `localhost:5000` (usually not running) → pages render with 0 projects/posts.
Use the production API (read-only GETs) so data-dependent code runs:

```bash
cd frontend
NEXT_PUBLIC_API_URL=https://sachin-dev-59j2.onrender.com npx next build
NEXT_PUBLIC_API_URL=https://sachin-dev-59j2.onrender.com npx next start -p 3177   # run in background
```
The Render API is on a free plan — the first request can take ~1 min to wake.

## Drive it
- `curl` pages into a temp dir and parse `<title>`, meta description, `<h1>`, canonical and every
  `<script type="application/ld+json">` (strip React's `<!-- -->` text separators before regex matching).
- `/robots.txt`, `/llms.txt`, `/sitemap.xml`, `/opengraph-image` (PNG — open it to look).
- Projects with empty `short_desc` (e.g. `wholesale`) exercise the fallback meta description.
- Don't screenshot `/blog/<slug>` against prod: `ViewPing` increments the live view count.

## Screenshots (Windows, headless Chrome)
`"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --force-prefers-reduced-motion --virtual-time-budget=10000 --window-size=W,H --screenshot=out.png URL`

Gotchas:
- Chrome won't lay out narrower than ~500px; a 390px window is cropped, not reflowed.
- For true 375px views, frame the page in an `<iframe style="width:375px">` — but serve the wrapper
  from localhost too (`python -m http.server`); a `file://` wrapper framing `localhost` gets its JS
  blocked (Private Network Access) and the page never hydrates.
- Scroll-triggered `Reveal` blocks may stay hidden inside nested iframes; check those in a direct load.
- In Git Bash, `curl -o` into a path with spaces fails silently (`000`) — `cd` into the dir first.
