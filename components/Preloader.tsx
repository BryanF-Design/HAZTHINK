"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { markSiteReady, prefersReducedMotion } from "@/lib/loader";
import { useT } from "@/lib/i18n";
import { brandColors } from "@/lib/site";

export default function Preloader() {
  const t = useT();
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    const finish = () => {
      html.classList.remove("is-loading");
      window.__lenis?.start();
      markSiteReady();
      setDone(true);
    };
    if (!el || !html.classList.contains("is-loading") || prefersReducedMotion()) {
      finish();
      return;
    }

    const progress = { value: 0 };
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(progress, {
      value: 100,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate() {
        if (count.current) count.current.textContent = String(Math.round(progress.value));
        el.style.setProperty("--p", String(progress.value / 100));
      },
    }).to(el, { opacity: 0, duration: 0.28, delay: 0.12, ease: "power1.inOut" });

    return () => { tl.kill(); };
  }, []);

  if (done) return null;
  return (
    <div ref={root} className="preloader" role="status" aria-label={t.common.loading}>
      <div className="pl-stage" aria-hidden="true">
        <div className="pl-lotus" />
        <p className="pl-word">HAZTHINK</p>
        <div className="pl-meta">
          <span>{t.common.tagline}</span>
          <span className="pl-count">
            <span ref={count}>0</span><small>%</small>
          </span>
        </div>
        <div className="pl-bars">
          {brandColors.map((color) => <i key={color} style={{ background: color }} />)}
        </div>
      </div>
    </div>
  );
}
