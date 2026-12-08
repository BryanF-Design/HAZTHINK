/**
 * Real HAZTHINK portfolio: pieces designed (and many printed) by Hazel.
 * Images live in /public/work as optimised WebP; reels as muted MP4 loops.
 */

export type WorkCat = "identidad" | "redes" | "publicidad" | "lonas" | "papeleria" | "textil" | "invitaciones" | "video";

export type WorkItem = {
  slug: string;
  cat: WorkCat;
  client: string;
  title: { es: string; en: string };
  w: number;
  h: number;
  /** Muted looping reel; the WebP of the same slug is its poster. */
  video?: boolean;
};

export const workCats: { key: WorkCat; color: string; ink: string }[] = [
  { key: "identidad", color: "var(--yellow)", ink: "#272100" },
  { key: "redes", color: "var(--blue)", ink: "#ffffff" },
  { key: "publicidad", color: "var(--orange)", ink: "#2c1100" },
  { key: "lonas", color: "var(--green)", ink: "#06210c" },
  { key: "papeleria", color: "var(--pink)", ink: "#ffffff" },
  { key: "textil", color: "var(--ink)", ink: "#fff6ee" },
  { key: "invitaciones", color: "var(--purple)", ink: "#ffffff" },
  { key: "video", color: "var(--pink-ink)", ink: "#ffffff" },
];

export const catStyle = (cat: WorkCat) => workCats.find((c) => c.key === cat)!;

/** Curated order: the "all" view alternates disciplines and formats. */
export const work: WorkItem[] = [
  { slug: "dr-apolinar-placa", cat: "identidad", client: "Dr. Apolinar Sánchez", title: { es: "Identidad y placa de consultorio", en: "Identity and office plaque" }, w: 1536, h: 1024 },
  { slug: "vindeza-preventa", cat: "redes", client: "Residencial Vindeza", title: { es: "Campaña de preventa en redes", en: "Social pre-sale campaign" }, w: 1200, h: 1200 },
  { slug: "farmacia-la-merced-carrito", cat: "lonas", client: "Farmacia La Merced", title: { es: "Lona para carrito de venta", en: "Vinyl banner for a sales cart" }, w: 1200, h: 1600 },
  { slug: "senda-reel", cat: "video", client: "Senda", title: { es: "Reel de lanzamiento", en: "Launch reel" }, w: 720, h: 720, video: true },
  { slug: "boda-kraft-liston", cat: "invitaciones", client: "Boda", title: { es: "Invitación kraft con listón", en: "Kraft invitation with ribbon" }, w: 1200, h: 1600 },
  { slug: "agricola-garduno", cat: "identidad", client: "Agrícola Garduño", title: { es: "Emblema de marca", en: "Brand emblem" }, w: 1200, h: 1200 },
  { slug: "playeras-fiestas-patrias", cat: "textil", client: "HAZTHINK", title: { es: "Colección de playeras Fiestas Patrias", en: "Mexican Independence T-shirt line" }, w: 1200, h: 1600 },
  { slug: "rico-sazon-menu", cat: "papeleria", client: "Rico Sazón", title: { es: "Menú impreso", en: "Printed menu" }, w: 1131, h: 1600 },
  { slug: "nails-beauty-letrero", cat: "identidad", client: "Nails and Beauty", title: { es: "Logotipo y letrero de fachada", en: "Logo and storefront sign" }, w: 1600, h: 1068 },
  { slug: "farmacia-san-valentin", cat: "publicidad", client: "Farmacia La Merced", title: { es: "Cartel de San Valentín", en: "Valentine's Day poster" }, w: 1149, h: 1600 },
  { slug: "juan-reyes-pride", cat: "redes", client: "Juan Reyes Studio", title: { es: "Post del Mes del Orgullo", en: "Pride Month post" }, w: 1200, h: 1200 },
  { slug: "dolce-melys-stand", cat: "lonas", client: "Dolce Melys", title: { es: "Lona de menú y pósters para bazar", en: "Menu banner and posters for a market stall" }, w: 1600, h: 1200 },
  { slug: "la-merced-letrero", cat: "identidad", client: "Papelería La Merced", title: { es: "Logotipo en letrero luminoso", en: "Logo on a lightbox sign" }, w: 1200, h: 1600 },
  { slug: "juan-reyes-tarjetas", cat: "papeleria", client: "Juan Reyes Studio", title: { es: "Tarjetas de presentación", en: "Business cards" }, w: 1080, h: 1080 },
  { slug: "dulces-reel", cat: "video", client: "Dulcería", title: { es: "Reel de producto", en: "Product reel" }, w: 720, h: 900, video: true },
  { slug: "bautizo-acuarela", cat: "invitaciones", client: "Bautizo", title: { es: "Invitación digital en acuarela", en: "Watercolour digital invitation" }, w: 1428, h: 860 },
  { slug: "diavi-pedido", cat: "publicidad", client: "DI'AVI", title: { es: "Flyer con QR a Instagram", en: "Flyer with Instagram QR" }, w: 1600, h: 1600 },
  { slug: "nails-beauty-manual-2", cat: "identidad", client: "Nails and Beauty", title: { es: "Manual de marca", en: "Brand guidelines" }, w: 720, h: 1280 },
  { slug: "la-merced-mochilas", cat: "redes", client: "Papelería La Merced", title: { es: "Campaña de regreso a clases", en: "Back-to-school campaign" }, w: 1200, h: 1200 },
  { slug: "disenando-emociones", cat: "textil", client: "HAZTHINK", title: { es: "Gráfico para playera", en: "T-shirt graphic" }, w: 1024, h: 1536 },
  { slug: "dolce-melys-etiquetas", cat: "papeleria", client: "Dolce Melys", title: { es: "Etiquetas para empaque", en: "Packaging stickers" }, w: 1200, h: 1600 },
  { slug: "sala-espera-medica", cat: "identidad", client: "Dr. Apolinar Sánchez", title: { es: "Logotipo aplicado en sala de espera", en: "Logo applied to a waiting room" }, w: 1024, h: 1024 },
  { slug: "kuriware-frase", cat: "redes", client: "KuriWare", title: { es: "Post para red de ventas", en: "Post for a sales network" }, w: 1200, h: 1200 },
  { slug: "xv-anos-impresa", cat: "invitaciones", client: "XV años", title: { es: "Invitación impresa", en: "Printed invitation" }, w: 1600, h: 875 },
  { slug: "vibrant-beauty-tarjeta", cat: "identidad", client: "Vibrant Beauty", title: { es: "Logotipo y tarjeta", en: "Logo and card" }, w: 1600, h: 1023 },
  { slug: "ipyest-postal", cat: "publicidad", client: "IPYEST", title: { es: "Postal institucional", en: "Institutional postcard" }, w: 1200, h: 1600 },
  { slug: "reina-primavera-banda", cat: "textil", client: "Festival de primavera", title: { es: "Banda impresa en listón", en: "Printed satin sash" }, w: 1600, h: 901 },
  { slug: "senda-ano-nuevo", cat: "redes", client: "Senda", title: { es: "Post de temporada", en: "Seasonal post" }, w: 1080, h: 1080 },
  { slug: "nails-beauty-manual", cat: "identidad", client: "Vibrant Beauty", title: { es: "Propuesta de identidad", en: "Identity proposal" }, w: 916, h: 1600 },
];

/** Pieces featured on the home page (5 slots, in the showcase's layout order). */
export const featured = ["dr-apolinar-placa", "farmacia-la-merced-carrito", "boda-kraft-liston", "vindeza-preventa", "dolce-melys-stand"].map(
  (s) => work.find((w) => w.slug === s)!,
);

export const workClients = new Set(work.map((w) => w.client).filter((c) => !["HAZTHINK", "Boda", "Bautizo", "XV años", "Festival de primavera", "Dulcería"].includes(c))).size;
