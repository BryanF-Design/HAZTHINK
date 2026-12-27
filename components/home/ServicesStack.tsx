"use client";

import ButtonArrow from "../ui/ButtonArrow";
import { useEffect, useRef } from "react";
import { useT } from "@/lib/i18n";
import { serviceStyles, wa } from "@/lib/site";
import ServiceArt from "../ui/ServiceArt";
import Split from "../Split";

/** Sticky stacking service cards: each one pins, the next slides over it. */
export default function ServicesStack() {
  const t = useT();
  const list = useRef<HTMLDivElement>(null);

  // Use a single, even stack only if the tallest card fits below the header.
  // On short screens or with enlarged type, let every card scroll in full.
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".svc-card"));
    const last = cards.at(-1);
    if (!last) return;
    const place = () => {
      const top = parseFloat(getComputedStyle(last).top);
      const room = window.innerHeight - top - 16;
      el.classList.toggle("is-stacked", cards.every((card) => card.offsetHeight <= room));
    };
    place();
    const observer = new ResizeObserver(place);
    cards.forEach((card) => observer.observe(card));
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <section id="servicios" className="svc" aria-labelledby="svc-title">
      <div className="section-head container">
        <p className="eyebrow" data-reveal>
          <span className="dot" />
          {t.services.eyebrow}
        </p>
        <h2 id="svc-title" className="h2" data-split>
          <Split text={t.services.title} />
        </h2>
        <p className="section-lead" data-reveal>
          {t.services.lead}
        </p>
      </div>

      <div ref={list} className="svc-list">
        {t.services.list.map((s, i) => {
          const st = serviceStyles[i];
          return (
            <article
              key={i}
              className="svc-card"
              style={{ ["--bg" as string]: st.color, ["--fg" as string]: st.ink, ["--i" as string]: i }}
              aria-labelledby={`svc-${i}`}
            >
              <div className="svc-inner">
                <div className="svc-copy">
                  <div className="svc-meta">
                    <span className="svc-num">0{i + 1}</span>
                    <span className="svc-medium">{s.medium}</span>
                  </div>
                  <h3 id={`svc-${i}`} className="svc-title">
                    {s.title}
                  </h3>
                  <p className="svc-lead">{s.lead}</p>
                  <p className="svc-label">{t.services.deliverables}</p>
                  <ul className="svc-items">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <a className="btn btn-ink svc-cta" href={wa(`${t.common.waDefault} (${s.title})`)} target="_blank" rel="noopener noreferrer">
                    <span>{t.services.cta}</span>
                    <ButtonArrow />
                  </a>
                </div>
                <ServiceArt kind={st.art} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
