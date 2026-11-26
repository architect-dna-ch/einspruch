import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Sozialhilfe-Entscheid anfechten — Frist & Vorgehen | Einspruch",
  description: "Leistung gekürzt oder verweigert? Gegen eine Verfügung des Sozialdienstes kannst du Beschwerde erheben. So gehst du vor.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/einsprache-sozialhilfe" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Sozialdienst"
      title="Beschwerde gegen einen Sozialhilfe-Entscheid"
      intro="Der Sozialdienst kürzt, verweigert oder verlangt etwas zurück? Wenn das in einer Verfügung steht, kannst du sie anfechten."
      sections={[
        {
          heading: "Verfügung verlangen",
          body: "Wichtige Entscheide müssen schriftlich mit Begründung und Rechtsmittelbelehrung kommen.\n\nBekommst du nur eine mündliche Info: eine anfechtbare Verfügung verlangen.",
        },
        {
          heading: "Die Frist",
          body: "Meist 30 Tage – sie steht in der Rechtsmittelbelehrung der Verfügung.\n\nDie Beschwerde geht an die dort genannte Stelle.",
        },
        {
          heading: "Was rein muss",
          body: "Was du beantragst · warum die Verfügung falsch ist · Belege (Budget, Mietvertrag, Arztzeugnis).",
        },
        {
          heading: "Hilfe holen",
          body: "Unabhängige Beratung bieten z. B. Sozialberatungsstellen oder die UFS (Unabhängige Fachstelle für Sozialhilferecht).",
        },
      ]}
      ctaGo="ahv"
      ctaLabel="Brief erstellen"
    />
  );
}
