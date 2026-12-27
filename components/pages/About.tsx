"use client";

import { useT } from "@/lib/i18n";
import PageHero from "./PageHero";
import Split from "../Split";
import Marquee from "../home/Marquee";
import Process from "../home/Process";
import Cta from "../home/Cta";

const colors = ["var(--blue)", "var(--green)", "var(--orange)", "var(--purple)", "var(--yellow)"];

const pillarIcons = [
  <g key="design">
    <path d="M9 55l6-27 20-8 9 9-8 20z" fill="var(--c)" />
    <path d="M9 55l13-13M32 17l7-7 15 15-7 7z" />
    <circle cx="25" cy="39" r="4" fill="var(--paper)" />
    <path d="M15 5v12M9 11h12M52 42v12M46 48h12" />
  </g>,
  <g key="process">
    <path d="M17 13h20a9 9 0 0 1 0 18H20a10 10 0 0 0 0 20h13" />
    <circle cx="12" cy="13" r="5" fill="var(--c)" />
    <circle cx="46" cy="47" r="13" fill="var(--c)" />
    <path d="m40 47 4 4 8-9" />
  </g>,
  <g key="studio">
    <path d="M6 32l26 14 26-14M6 43l26 14 26-14" />
    <path d="M6 21 32 7l26 14-26 14z" fill="var(--c)" />
    <path d="m26 21 6-3 6 3-6 3z" fill="currentColor" />
  </g>,
];

export default function About() {
  const t = useT();
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} color="var(--blue)" word={a.eyebrow.toUpperCase()} />

      <section className="story container" aria-labelledby="story-title">
        <div className="story-head">
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {a.storyEyebrow}
          </p>
          <h2 id="story-title" className="h2" data-split>
            <Split text={a.storyTitle} />
          </h2>
        </div>
        <div className="story-body" data-stagger>
          {a.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="facts" data-stagger>
          {a.facts.map((f, i) => (
            <div key={i} className="fact" style={{ ["--c" as string]: colors[i] }}>
              <b>{f.big}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Marquee />

      <section className="pillars container" aria-labelledby="pillars-title">
        <p className="eyebrow" data-reveal>
          <span className="dot" />
          {a.pillarsEyebrow}
        </p>
        <h2 id="pillars-title" className="h2" data-split>
          <Split text={a.pillarsTitle} />
        </h2>
        <div className="pillar-grid" data-stagger>
          {a.pillars.map((p, i) => (
            <article key={i} className="pillar" style={{ ["--c" as string]: colors[i] }}>
              <div className="pillar-head">
                <span className="pillar-num">0{i + 1}</span>
                <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  {pillarIcons[i]}
                </svg>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <Process />

      <section className="values container" aria-labelledby="values-title">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {a.valuesEyebrow}
          </p>
          <h2 id="values-title" className="h2" data-split>
            <Split text={a.valuesTitle} />
          </h2>
        </div>
        <ul className="value-list" data-stagger>
          {a.values.map((v, i) => (
            <li key={i} style={{ ["--c" as string]: colors[i + 1] }}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Cta />
    </>
  );
}
