"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useLang, useT } from "@/lib/i18n";
import { wa } from "@/lib/site";
import { ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/loader";
import { catStyle, work, workCats, workClients, type WorkCat, type WorkItem } from "@/lib/work";
import Split from "../Split";
import WhatsAppIcon from "../WhatsAppIcon";

const src = (it: WorkItem) => `/work/${it.slug}.webp`;
const pad = (n: number) => String(n).padStart(2, "0");

/** Muted reel that only plays while on screen (and never with reduced motion). */
function Reel({ it, label, className }: { it: WorkItem; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={className}
      src={`/work/${it.slug}.mp4`}
      poster={src(it)}
      width={it.w}
      height={it.h}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}

export default function Portfolio() {
  const t = useT();
  const { lang } = useLang();
  const w = t.work;
  const en = lang === "en";
  const [cat, setCat] = useState<WorkCat | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  const list = useMemo(() => (cat === "all" ? work : work.filter((it) => it.cat === cat)), [cat]);
  const counts = useMemo(() => Object.fromEntries(workCats.map((c) => [c.key, work.filter((it) => it.cat === c.key).length])), []);
  const title = (it: WorkItem) => (en ? it.title.en : it.title.es);
  const use = (it: WorkItem) => (en ? it.use.en : it.use.es);

  // Page height changes when filtering: let ScrollTrigger re-measure the footer & co.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    return () => window.clearTimeout(id);
  }, [cat]);

  const choose = (c: WorkCat | "all") => {
    if (c === cat) return;
    setCat(c);
    const top = grid.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 && grid.current) {
      const y = window.scrollY + top - 160;
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="pf" aria-labelledby="pf-title">
      <div className="container">
        <div className="pf-head">
          <div>
            <p className="eyebrow" data-reveal>
              <span className="dot" />
              {w.eyebrow}
            </p>
            <h2 id="pf-title" className="h2" data-split>
              <Split text={w.title} />
            </h2>
            <p className="section-lead" data-reveal>
              {w.lead}
            </p>
          </div>
          <dl className="pf-stats" data-stagger>
            <div>
              <dt>{w.stats.pieces}</dt>
              <dd>{work.length}</dd>
            </div>
            <div>
              <dt>{w.stats.brands}</dt>
              <dd>{workClients}+</dd>
            </div>
            <div>
              <dt>{w.stats.disciplines}</dt>
              <dd>{workCats.length}</dd>
            </div>
          </dl>
        </div>

        <div className="pf-filters" role="group" aria-label={w.filter}>
          <button type="button" className="pf-chip" aria-pressed={cat === "all"} onClick={() => choose("all")} style={{ ["--c" as string]: "var(--ink)", ["--fg" as string]: "var(--paper)" }}>
            {w.all} <sup>{work.length}</sup>
          </button>
          {workCats.map((c) => (
            <button
              key={c.key}
              type="button"
              className="pf-chip"
              aria-pressed={cat === c.key}
              onClick={() => choose(c.key)}
              style={{ ["--c" as string]: c.color, ["--fg" as string]: c.ink }}
            >
              <i aria-hidden="true" />
              {w.cats[c.key]} <sup>{counts[c.key]}</sup>
            </button>
          ))}
        </div>

        <div ref={grid} className="pf-grid" key={cat} aria-live="polite">
          {list.map((it, i) => {
            const st = catStyle(it.cat);
            return (
              <figure key={it.slug} className="pf-item" style={{ ["--i" as string]: Math.min(i, 12), ["--c" as string]: st.color, ["--fg" as string]: st.ink }}>
                <button type="button" className="pf-open" onClick={() => setOpen(i)} data-cursor={it.video ? w.play : w.view} aria-label={`${w.view}: ${it.client} — ${title(it)}`} aria-describedby={`pf-use-${it.slug}`}>
                  {it.video ? (
                    <Reel it={it} label={`${it.client} — ${title(it)}`} className="pf-img" />
                  ) : (
                    <Image
                      className="pf-img"
                      src={src(it)}
                      alt={`${it.client} — ${title(it)}`}
                      width={it.w}
                      height={it.h}
                      sizes="(max-width: 699px) 50vw, (max-width: 1099px) 33vw, 460px"
                      loading={i < 6 ? "eager" : "lazy"}
                    />
                  )}
                  <span className="pf-tag">{it.video && <b aria-hidden="true">●</b>}{w.cats[it.cat]}</span>
                  <span className="pf-plus" aria-hidden="true">+</span>
                </button>
                <figcaption className="pf-meta">
                  <span className="pf-client">{it.client}</span>
                  <strong className="pf-title">{title(it)}</strong>
                  <span className="pf-use" id={`pf-use-${it.slug}`}>
                    <i aria-hidden="true">↳</i>
                    {use(it)}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {open !== null && createPortal(<Lightbox items={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />, document.body)}
    </section>
  );
}

function Lightbox({ items, index, onIndex, onClose }: { items: WorkItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const t = useT();
  const { lang } = useLang();
  const w = t.work;
  const it = items[index];
  const st = catStyle(it.cat);
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const title = lang === "en" ? it.title.en : it.title.es;
  const use = lang === "en" ? it.use.en : it.use.es;

  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.documentElement.classList.add("lb-open");
    closeBtn.current?.focus();
    return () => {
      document.documentElement.classList.remove("lb-open");
      if (!document.documentElement.classList.contains("is-loading")) window.__lenis?.start();
      prevFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && box.current) {
        const f = box.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, onClose]);

  // Warm the neighbours so arrows feel instant.
  useEffect(() => {
    [1, -1].forEach((d) => {
      const n = items[(index + d + items.length) % items.length];
      if (!n.video) new window.Image().src = src(n);
    });
  }, [index, items]);

  return (
    <div
      ref={box}
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={`${it.client} — ${title}`}
      style={{ ["--c" as string]: st.color, ["--fg" as string]: st.ink }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
      data-lenis-prevent
    >
      <div className="lb-top">
        <span className="lb-count">
          {pad(index + 1)} <i>/ {pad(items.length)}</i>
        </span>
        <button ref={closeBtn} type="button" className="lb-close" onClick={onClose} aria-label={w.close}>
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <div className="lb-stage" key={it.slug} onClick={(e) => e.target === e.currentTarget && onClose()}>
        {it.video ? (
          <video className="lb-media" src={`/work/${it.slug}.mp4`} poster={src(it)} width={it.w} height={it.h} autoPlay muted loop playsInline controls />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="lb-media" src={src(it)} alt={`${it.client} — ${title}`} width={it.w} height={it.h} />
        )}
      </div>

      <div className="lb-bar">
        <button type="button" className="lb-nav" onClick={() => go(-1)} aria-label={w.prev}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="lb-info" aria-live="polite">
          <span className="lb-tag">{w.cats[it.cat]}</span>
          <strong>{it.client}</strong>
          <span>{title}</span>
          <span className="lb-use">
            <b>{w.use}:</b> {use}
          </span>
        </div>
        <a className="btn btn-cream lb-cta" href={wa(`${w.waPiece} ${it.client} — ${title}`)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="btn-icon" />
          <span>{w.want}</span>
        </a>
        <button type="button" className="lb-nav" onClick={() => go(1)} aria-label={w.next}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
