import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Einsprache Steuerveranlagung — Frist 30 Tage | Einspruch",
  description: "Fehler in der Steuerveranlagung? Innert 30 Tagen kannst du schriftlich Einsprache erheben. So formulierst du sie richtig.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/einsprache-steuerveranlagung" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Steuern"
      title="Einsprache gegen die Steuerveranlagung"
      intro="Die Steuerverwaltung hat einen Abzug gestrichen oder dein Einkommen zu hoch eingeschätzt? Mit einer Einsprache wird die Veranlagung nochmals geprüft."
      sections={[
        {
          heading: "Die Frist",
          body: "30 Tage ab Zustellung der Veranlagungsverfügung (direkte Bundessteuer: DBG Art. 132; die Kantone kennen dieselbe Frist).\n\nDie genaue Frist steht in der Rechtsmittelbelehrung.",
        },
        {
          heading: "Die Form",
          body: "Schriftlich und begründet: was ist falsch, was beantragst du, welche Belege gehören dazu.",
        },
        {
          heading: "Häufige Gründe",
          body: "Gestrichene Berufsauslagen · nicht berücksichtigte Krankheitskosten · falsches Einkommen · Schätzung nach Ermessen, weil die Erklärung zu spät war.",
        },
        {
          heading: "Was du brauchst",
          body: "Die Verfügung · deine Steuererklärung · Belege für jeden Punkt, den du beanstandest.",
        },
      ]}
      ctaGo="gemeinde"
      ctaLabel="Brief erstellen"
    />
  );
}
