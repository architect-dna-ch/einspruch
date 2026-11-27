import type { MetadataRoute } from "next";

const BASE = "https://einspruch.architect-dna.ch";
const PAGES = [
  "",
  "krankenkasse-rechnung-abgelehnt",
  "vermieter-kaution-zurueckfordern",
  "ordnungsbusse-einsprache-frist",
  "fristenrechner",
  "wegweiser",
  "fallpruefung",
  "belegmappe",
  "mietzinserhoehung-anfechten",
  "einsprache-steuerveranlagung",
  "krankenkasse-kuendigen",
  "rechtsvorschlag-betreibung",
  "arbeitszeugnis-berichtigen",
  "einsprache-sozialhilfe",
  "rechtliches",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: p ? `${BASE}/${p}` : BASE, changeFrequency: "monthly", priority: p ? 0.7 : 1 }));
}
