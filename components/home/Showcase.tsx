"use client";

import ButtonArrow from "../ui/ButtonArrow";
import Image from "next/image";
import Link from "next/link";
import { useLang, useT } from "@/lib/i18n";
import { catStyle, featured } from "@/lib/work";
import Split from "../Split";

// Gentle drift: the photo (inset -20%) never shows its edges.
const speeds = [0.06, -0.08, 0.1, -0.05, 0.07];
// Each photo spans a different number of columns in the collage.
const photoSizes = [
  "(max-width: 899px) 92vw, (max-width: 1440px) 53vw, 760px",
  "(max-width: 899px) 45vw, (max-width: 1440px) 29vw, 420px",
  "(max-width: 899px) 45vw, (max-width: 1440px) 29vw, 420px",
  "(max-width: 899px) 92vw, (max-width: 1440px) 45vw, 650px",
  "(max-width: 899px) 92vw, (max-width: 1440px) 61vw, 875px",
];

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
              <Link href="/proyectos" className="sc-media" data-clip data-cursor={t.work.view} aria-label={`${it.client} — ${title}`}>
                <div className="sc-art sc-photo" data-speed={speeds[i]}>
                  <Image src={`/work/${it.slug}.webp`} alt="" fill sizes={photoSizes[i]} loading="lazy" />
                </div>
              </Link>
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
          <Link href="/proyectos" className="btn btn-ghost">
            <span>{t.showcase.more}</span>
            <ButtonArrow direction="right" />
          </Link>
        </div>
      )}
    </section>
  );
}
