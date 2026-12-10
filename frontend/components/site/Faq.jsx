import Link from "next/link";
import { Reveal, RevealText } from "./Reveal";

// Home-page FAQ. Native <details> so it works without JavaScript and every
// answer is in the HTML that search engines and AI crawlers read.
export default function Faq({
  items,
  number,
  id = "faq",
  title = ["Questions,", "answered."],
  intro = "Price, timelines and how working together goes — the things clients usually ask first.",
}) {
  if (!items?.length) return null;
  return (
    <section id={id} className="container-site scroll-mt-24 pb-24 md:pb-36">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="label-mono text-dim">({number}) — FAQ</p>
            <h2 className="mt-4 font-serif text-[clamp(2.8rem,5.2vw,5.2rem)] leading-[0.92] tracking-[-0.02em]">
              <RevealText text={title[0]} /> <RevealText text={title[1]} className="italic" delay={0.1} />
            </h2>
            {intro ? <p className="mt-6 max-w-sm leading-relaxed text-ink/75">{intro}</p> : null}
          </div>
        </div>

        <ul className="border-b border-line md:col-span-7 md:col-start-6">
          {items.map((item, i) => (
            <Reveal as="li" key={item.question} delay={(i % 4) * 0.05} className="border-t border-line">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 md:py-8 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.3rem)] leading-[1.1] tracking-tight transition-colors duration-300 group-hover:text-brand">
                    {item.question}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-transform duration-500 ease-expo group-open:rotate-45 group-open:border-brand group-open:text-brand"
                  >
                    +
                  </span>
                </summary>
                <div className="max-w-[60ch] pb-8 pr-12 text-lg leading-relaxed text-ink/80">
                  <p>{item.answer}</p>
                  {item.link ? (
                    <Link href={item.link.href} className="label-mono link-line mt-4 inline-block text-ink hover:text-brand">
                      {item.link.label} →
                    </Link>
                  ) : null}
                </div>
              </details>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
