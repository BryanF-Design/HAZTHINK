"use client";

import Image from "next/image";
import { useLang, useT } from "@/lib/i18n";
import { catStyle, featured } from "@/lib/work";
import Split from "../Split";
import TransitionLink from "../TransitionLink";

// Gentle drift: the photo (inset -20%) never shows its edges.
const speeds = [0.06, -0.08, 0.1, -0.05, 0.07];

/** Parallax collage of real client work. */
export default function Showcase({ showMore = true }: { showMore?: boolean }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <section className="sc container" aria-labelledby="sc-title">
      <div className="section-head">
        <p className="eyebrow" data-reveal>
          <span className="dot" />
          {t.showcase.eyebrow}
        </p>
        <h2 id="sc-title" className="h2" data-split>
          <Split text={t.showcase.title} />
        </h2>
        <p className="section-lead" data-reveal>
          {t.showcase.lead}
        </p>
      </div>
      <div className="sc-grid">
        {featured.map((it, i) => {
          const title = lang === "en" ? it.title.en : it.title.es;
          return (
            <figure key={it.slug} className={`sc-item sc-item-${i}`} style={{ ["--c" as string]: catStyle(it.cat).color }}>
              <TransitionLink href="/proyectos" className="sc-media" data-clip data-cursor={t.work.view} aria-label={`${it.client} — ${title}`}>
                <div className="sc-art sc-photo" data-speed={speeds[i]}>
                  <Image src={`/work/${it.slug}.webp`} alt="" fill sizes="(max-width: 899px) 100vw, 60vw" />
                </div>
              </TransitionLink>
              <figcaption>
                <span>
                  {t.work.cats[it.cat]} · {it.client}
                </span>
                <strong>{title}</strong>
              </figcaption>
            </figure>
          );
        })}
      </div>
      {showMore && (
        <div className="sc-more" data-reveal>
          <TransitionLink href="/proyectos" className="btn btn-ghost">
            <span>{t.showcase.more}</span>
            <i aria-hidden="true">→</i>
          </TransitionLink>
        </div>
      )}
    </section>
  );
}
