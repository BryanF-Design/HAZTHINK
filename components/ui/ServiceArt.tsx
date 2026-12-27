"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";
import type { ArtKind } from "@/lib/site";
import { work } from "@/lib/work";

const samples: Record<ArtKind, string> = {
  social: "la-merced-mochilas",
  print: "dolce-melys-stand",
  brand: "nails-beauty-letrero",
  ads: "farmacia-san-valentin",
  invite: "bautizo-acuarela",
};

export default function ServiceArt({ kind }: { kind: ArtKind }) {
  const { lang } = useLang();
  const item = work.find((piece) => piece.slug === samples[kind])!;
  const title = lang === "en" ? item.title.en : item.title.es;

  return (
    <figure className={`svc-art svc-art-${kind}`}>
      <div className="svc-print" style={{ ["--ratio" as string]: item.w / item.h }}>
        <Image
          src={`/work/${item.slug}.webp`}
          alt={kind === "invite" ? title : `${title} · ${item.client}`}
          width={item.w}
          height={item.h}
          sizes="(max-width: 899px) 75vw, (max-width: 1500px) 35vw, 540px"
          loading="lazy"
        />
      </div>
    </figure>
  );
}
