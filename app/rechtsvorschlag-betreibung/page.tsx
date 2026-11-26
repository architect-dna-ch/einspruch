import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Rechtsvorschlag gegen Betreibung — 10 Tage Frist | Einspruch",
  description: "Zahlungsbefehl erhalten und die Forderung stimmt nicht? Mit einem Rechtsvorschlag innert 10 Tagen stoppst du die Betreibung.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/rechtsvorschlag-betreibung" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Betreibung"
      title="Rechtsvorschlag erheben"
      intro="Ein Zahlungsbefehl ist kein Urteil. Stimmt die Forderung nicht, stoppst du die Betreibung mit einem Rechtsvorschlag – kostenlos."
      sections={[
        {
          heading: "Die Frist",
          body: "10 Tage ab Zustellung des Zahlungsbefehls (SchKG Art. 74).\n\nSie ist kurz – lieber sofort handeln.",
        },
        {
          heading: "Die Form",
          body: "Mündlich oder schriftlich beim Betreibungsamt, oder direkt bei der Zustellung.\n\nEine Begründung ist nicht nötig.",
        },
        {
          heading: "Was danach kommt",
          body: "Der Gläubiger muss vor Gericht oder in einem Verfahren beweisen, dass er recht hat. Bis dahin ist die Betreibung blockiert.",
        },
        {
          heading: "Wichtig",
          body: "Nur Rechtsvorschlag erheben, wenn du die Forderung wirklich bestreitest. Eine offene Schuld verschwindet dadurch nicht.",
        },
      ]}
      ctaGo="andere"
      ctaLabel="Brief erstellen"
    />
  );
}
