"use client";

import { useT } from "@/lib/i18n";
import PageHero from "./PageHero";
import Portfolio from "./Portfolio";
import Cta from "../home/Cta";

export default function Projects() {
  const t = useT();
  const p = t.projects;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} color="var(--orange)" word={p.eyebrow.toUpperCase()} />
      <Portfolio />
      <Cta title={p.ctaTitle} accent="" lead={p.ctaLead} />
    </>
  );
}
