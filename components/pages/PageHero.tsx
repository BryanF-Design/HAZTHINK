"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { onSiteReady, prefersReducedMotion } from "@/lib/loader";
import Split from "../Split";

type Props = { eyebrow: string; title: string; lead: string; color?: string; word?: string };

export default function PageHero({ eyebrow, title, lead, color = "var(--pink)", word = "HAZTHINK" }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let ctx: gsap.Context | undefined;
    const off = onSiteReady(() => {
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(q(".ph-title .c"), { yPercent: 120, rotate: 6 }, { yPercent: 0, rotate: 0, stagger: 0.012, duration: 0.85 })
          .fromTo(q(".ph-fade"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.8 }, 0.12)
          .fromTo(q(".ph-lotus"), { scale: 0.84, rotate: -12, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.85 }, 0.2);
        gsap.to(q(".ph-lotus"), { yPercent: -6, rotate: 12, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      }, el);
    });
    return () => {
      off();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="ph" style={{ ["--c" as string]: color }}>
      <p className="ph-word" aria-hidden="true">
        {word}
      </p>
      <div className="ph-inner container">
        <p className="eyebrow ph-fade">
          <span className="dot" />
          {eyebrow}
        </p>
        <h1 className="ph-title">
          <Split text={title} />
        </h1>
        <p className="ph-lead ph-fade">{lead}</p>
      </div>
      <Image className="ph-lotus" src="/brand/lotus.svg" alt="" width={724} height={570} loading="eager" />
    </section>
  );
}
