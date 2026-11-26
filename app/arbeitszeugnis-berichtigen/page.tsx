import type { Metadata } from "next";
import GuidePage from "../GuidePage";

export const metadata: Metadata = {
  title: "Arbeitszeugnis berichtigen lassen — so geht's | Einspruch",
  description: "Dein Arbeitszeugnis ist unvollständig oder unfair formuliert? Du hast ein Recht auf ein wahres und wohlwollendes Zeugnis.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/arbeitszeugnis-berichtigen" },
};

export default function Page() {
  return (
    <GuidePage
      kicker="Arbeitgeber"
      title="Arbeitszeugnis berichtigen lassen"
      intro="Ein schlechtes oder lückenhaftes Zeugnis begleitet dich bei jeder Bewerbung. Du darfst eine Berichtigung verlangen."
      sections={[
        {
          heading: "Dein Anspruch",
          body: "Du kannst jederzeit ein Zeugnis verlangen, das sich über Art und Dauer der Arbeit sowie über Leistung und Verhalten ausspricht (OR Art. 330a).",
        },
        {
          heading: "Wahr und wohlwollend",
          body: "Das Zeugnis muss wahr sein und dein Weiterkommen nicht unnötig erschweren.\n\nVersteckte Codes und Lücken darfst du beanstanden.",
        },
        {
          heading: "So gehst du vor",
          body: "Schriftlich: welche Sätze falsch sind, wie sie richtig lauten sollen, und eine Frist für die Korrektur.",
        },
        {
          heading: "Wenn nichts passiert",
          body: "Als letzter Schritt bleibt die Klage beim Arbeitsgericht – bis CHF 30'000 kostenlos.",
        },
      ]}
      ctaGo="arbeitgeber"
      ctaLabel="Brief erstellen"
    />
  );
}
