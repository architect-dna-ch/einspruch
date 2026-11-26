import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Mietzinserhöhung anfechten — Frist & Vorgehen | Einspruch",
  description: "Der Vermieter erhöht die Miete? Du kannst die Erhöhung innert 30 Tagen anfechten. So gehst du vor, mit den passenden OR-Artikeln.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/mietzinserhoehung-anfechten" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Vermieter"
      title="Mietzinserhöhung anfechten"
      intro="Eine Mieterhöhung musst du nicht einfach akzeptieren. Ist sie nicht begründet oder nicht korrekt mitgeteilt, kannst du sie anfechten – kostenlos bei der Schlichtungsbehörde."
      sections={[
        {
          heading: "Die Form",
          body: "Eine Erhöhung muss auf dem amtlich genehmigten Formular mitgeteilt und begründet werden (OR Art. 269d).\n\nFehlt das Formular oder die Begründung, ist die Erhöhung nichtig.",
        },
        {
          heading: "Die Frist",
          body: "30 Tage ab Empfang der Mitteilung (OR Art. 270b).\n\nDie Anfechtung geht an die Schlichtungsbehörde für Mietsachen deines Bezirks – nicht an den Vermieter.",
        },
        {
          heading: "Was erlaubt ist",
          body: "Erhöhungen aus Referenzzinssatz, Teuerung oder wertvermehrenden Investitionen.\n\nNicht erlaubt: ein übersetzter Ertrag (OR Art. 269).",
        },
        {
          heading: "Was du brauchst",
          body: "Die Mitteilung mit Datum · deinen Mietvertrag · eine kurze Begründung, warum die Erhöhung nicht stimmt.",
        },
      ]}
      ctaGo="vermieter"
      ctaLabel="Brief erstellen"
    />
  );
}
