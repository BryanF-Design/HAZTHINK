"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { onSiteReady, prefersReducedMotion } from "@/lib/loader";
import { useT } from "@/lib/i18n";

const colors = ["var(--blue)", "var(--green)", "var(--yellow)", "var(--orange)", "var(--purple)"];

/** Two tilted bands that run in opposite directions and react to scroll velocity. */
export default function Marquee() {
  const t = useT();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const off = onSiteReady(() => {
      ctx = gsap.context(() => {
        const tracks = gsap.utils.toArray<HTMLElement>(".mq-track", el);
        const loops = tracks.map((tr, i) =>
          gsap.fromTo(tr, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 28, ease: "none", repeat: -1 }),
        );
        let dir = 1;
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (self.direction !== dir) dir = self.direction;
            const boost = gsap.utils.clamp(1, 2.5, 1 + Math.abs(self.getVelocity()) / 500);
            loops.forEach((l) => {
              gsap.to(l, { timeScale: boost * dir, duration: 0.25, overwrite: true });
              gsap.to(l, { timeScale: dir, duration: 1.4, delay: 0.25 });
            });
          },
        });
      }, el);
    });
    return () => {
      off();
      ctx?.revert();
    };
  }, []);

  const row = (k: number) =>
    [0, 1].map((dup) => (
      <span key={`${k}-${dup}`} className="mq-group" aria-hidden={dup === 1 || k === 1}>
        {t.marquee.map((m, i) => (
          <span key={m} className="mq-item">
            {m}
            {k === 0 && <i className="mq-dot" style={{ background: colors[i % colors.length] }} />}
          </span>
        ))}
      </span>
    ));

  return (
    <div ref={root} className="mq" aria-label={t.services.eyebrow}>
      <div className="mq-band mq-band-pink">
        <div className="mq-track">{row(0)}</div>
      </div>
      <div className="mq-band mq-band-lilac" aria-hidden="true">
        <div className="mq-track">{row(1)}</div>
      </div>
    </div>
  );
}
