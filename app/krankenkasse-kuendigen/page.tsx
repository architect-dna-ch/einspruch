import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Krankenkasse kündigen — bis 30. November | Einspruch",
  description: "Grundversicherung wechseln und Prämien sparen: Die Kündigung muss bis 30. November bei der Kasse sein. So geht's richtig.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/krankenkasse-kuendigen" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Krankenkasse"
      title="Grundversicherung kündigen"
      intro="Die Leistungen der Grundversicherung sind überall gleich – die Prämien nicht. Ein Wechsel spart oft mehrere hundert Franken im Jahr."
      sections={[
        {
          heading: "Die Frist",
          body: "Die Kündigung muss bis spätestens 30. November bei der Krankenkasse eingetroffen sein – nicht nur abgeschickt (KVG Art. 7).\n\nWechsel gilt per 1. Januar.",
        },
        {
          heading: "Unter dem Jahr",
          body: "Mit Standardfranchise (CHF 300) kannst du zusätzlich auf Ende Juni kündigen, mit 3 Monaten Frist.",
        },
        {
          heading: "So geht's sicher",
          body: "Eingeschrieben schicken · erst kündigen, wenn die neue Kasse dich aufgenommen hat (sie muss jeden aufnehmen) · keine offenen Prämien.",
        },
        {
          heading: "Zusatzversicherung",
          body: "Gilt separat, mit eigenen Fristen im Vertrag. Nicht automatisch mit kündigen.",
        },
      ]}
      ctaGo="kuendigung"
      ctaLabel="Brief erstellen"
    />
  );
}
