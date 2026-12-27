"use client";

import ButtonArrow from "./ui/ButtonArrow";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, site, wa } from "@/lib/site";
import { useT } from "@/lib/i18n";
import LangSwitcher from "./LangSwitcher";
import Link from "next/link";
import Logo from "./Logo";
import Magnetic from "./Magnetic";
import { A11yButton } from "./A11yPanel";
import WhatsAppIcon from "./WhatsAppIcon";

const menuColors = ["var(--blue)", "var(--green)", "var(--orange)", "var(--purple)"];

export default function Header() {
  const pathname = usePathname();
  const t = useT();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const el = header.current;
      if (!el) return;
      el.classList.toggle("is-scrolled", y > 8);
      if (y > 100 && Math.abs(y - last) < 6) return;
      el.classList.toggle("is-hidden", !open && y > last && y > 100);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
    } else {
      if (!document.documentElement.classList.contains("is-loading")) window.__lenis?.start();
    }
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header ref={header} className={`site-header${open ? " menu-open" : ""}`}>
        <Link href="/" onClick={() => setOpen(false)} className="header-logo" aria-label={t.common.home}>
          <Logo light={open} />
        </Link>

        <nav className="header-nav" aria-label="Navegación principal">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${pathname === item.href ? " is-current" : ""}`}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <span className="roll">
                <span data-text={t.nav[item.key]}>{t.nav[item.key]}</span>
              </span>
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LangSwitcher />
          <A11yButton inline />
          <Magnetic>
            <a className="btn btn-pink btn-sm header-cta" aria-label={`${t.common.quote} · ${t.common.waAria}`} href={wa()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>{t.common.quote}</span>
              <ButtonArrow />
            </a>
          </Magnetic>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.common.menuClose : t.common.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="site-menu" className="site-menu" aria-hidden={!open} inert={!open} data-lenis-prevent>
        <nav className="menu-links" aria-label={t.common.menu}>
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="menu-link" style={{ ["--c" as string]: menuColors[i] }}>
              <span className="menu-link-inner">
                <small>0{i + 1}</small>
                {t.nav[item.key]}
              </span>
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          <LangSwitcher variant="segmented" />
          <a href={wa()} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.phoneLabel}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </div>
    </>
  );
}
