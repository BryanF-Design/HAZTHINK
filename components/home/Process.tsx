"use client";

import { useT } from "@/lib/i18n";

const colors = ["var(--blue)", "var(--green)", "var(--orange)", "var(--purple)"];

export default function Process() {
  const { process } = useT();
  return (
    <section className="pr" aria-labelledby="pr-title">
      <div className="container">
        <div className="pr-intro" data-reveal>
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="dot" />
              {process.eyebrow}
            </p>
            <h2 id="pr-title" className="h2">{process.title}</h2>
          </div>
          <p className="section-lead">{process.lead}</p>
        </div>
        <div className="pr-track" data-stagger>
          {process.steps.map((s, i) => (
            <article key={i} className="pr-card" style={{ ["--c" as string]: colors[i] }}>
              <div className="pr-top" aria-hidden="true">
                <span className="pr-num">0{i + 1}</span>
                <div className={`pr-glyph pr-glyph-${i}`}>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
