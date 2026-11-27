import type { Metadata } from "next";
import { OWNER } from "@/app/lib/owner";

export const metadata: Metadata = {
  title: "Impressum, Nutzungsbedingungen & Datenschutz | Einspruch",
  description: "Wer Einspruch betreibt, was das Tool ist und was nicht, und was mit deinen Angaben passiert.",
  alternates: { canonical: "https://einspruch.architect-dna.ch/rechtliches" },
};

const H = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="display text-2xl mt-12 mb-3" style={{ color: "var(--ink)" }}>{children}</h2>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[15px] leading-relaxed mb-3" style={{ color: "var(--ink-2)" }}>{children}</p>
);

export default function Page() {
  return (
    <main className="max-w-2xl mx-auto px-5 py-14">
      <a href="/" className="text-sm mb-8 block" style={{ color: "var(--ink-3)" }}>← Einspruch</a>
      <p className="kicker mb-3">Rechtliches</p>
      <h1 className="display text-4xl mb-4 leading-tight" style={{ color: "var(--ink)" }}>Kurz und ehrlich.</h1>
      <P>
        <a href="#impressum" className="underline">Impressum</a> · <a href="#nutzung" className="underline">Nutzungsbedingungen</a> ·{" "}
        <a href="#haftung" className="underline">Haftung</a> · <a href="#datenschutz" className="underline">Datenschutz</a>
      </P>

      <H id="impressum">Impressum</H>
      <P>
        {OWNER.name}<br />
        {OWNER.address || "Postadresse auf Anfrage per E-Mail"}<br />
        Schweiz<br />
        E-Mail: <a href={`mailto:${OWNER.email}`} className="underline">{OWNER.email}</a>
      </P>
      <P>Einspruch ist ein Einzelprojekt von Architect-DNA (architect-dna.ch).</P>

      <H id="nutzung">Nutzungsbedingungen</H>
      <P>
        <strong>Was Einspruch ist:</strong> eine Formulierungshilfe. Das Tool erstellt mit Hilfe von KI einen Entwurf
        für deinen eigenen Brief, mit Gesetzesartikeln, die zu deiner Beschreibung passen könnten.
      </P>
      <P>
        <strong>Was Einspruch nicht ist:</strong> keine Rechtsberatung, keine Anwaltskanzlei und keine Vertretung. Es
        entsteht kein Auftrags- oder Mandatsverhältnis über eine Rechtsberatung. Die Ratgeber-Seiten geben allgemeine
        Informationen wieder und ersetzen keine Prüfung deines Einzelfalls.
      </P>
      <P>
        <strong>Deine Verantwortung:</strong> Du prüfst den Entwurf vor dem Versand, insbesondere Fristen, Beträge,
        Namen und die zitierten Artikel. Fristen und Rechtsmittel stehen verbindlich in der Verfügung bzw. in der
        Rechtsmittelbelehrung, die du erhalten hast. Bei grösseren Beträgen oder unklarer Rechtslage wende dich an eine
        Fachperson (z. B. Rechtsberatungsstelle, Mieterverband, Anwältin/Anwalt).
      </P>
      <P>
        <strong>Premium (CHF 4.90 für 10 Briefe):</strong> einmalige Zahlung, kein Abo. Die Briefe werden auf diesem
        Gerät freigeschaltet. Da die Leistung digital und sofort erbracht wird, ist eine Rückerstattung nach Nutzung
        ausgeschlossen; bei einem technischen Fehler melde dich per E-Mail, wir finden eine Lösung.
      </P>
      <P>
        <strong>Fallprüfung (CHF 5):</strong> eine kurze, unverbindliche Ersteinschätzung durch eine Person, ob sich ein
        Weiterverfolgen lohnt. Sie beruht nur auf deinen Angaben, ist keine Rechtsberatung und keine Erfolgsgarantie.
      </P>
      <P>
        <strong>Bearbeitung eines Falls:</strong> nur nach separater schriftlicher Vereinbarung (Umfang, Preis,
        Erfolgshonorar) im Einzelfall. Keine Vertretung vor Gericht.
      </P>
      <P>
        <strong>Missbrauch:</strong> Das Tool darf nicht für beleidigende, drohende, täuschende oder rechtswidrige Briefe
        verwendet werden.
      </P>

      <H id="haftung">Haftung</H>
      <P>
        Die Inhalte werden sorgfältig erstellt, können aber Fehler enthalten, und KI-Texte können falsche oder veraltete
        Angaben machen. Für Inhalt, Richtigkeit, Vollständigkeit und Aktualität der Entwürfe und Ratgeber wird keine
        Gewähr übernommen.
      </P>
      <P>
        Jede Haftung für Schäden aus der Nutzung von Einspruch, insbesondere für verpasste Fristen, abgelehnte
        Einsprachen, entgangene Leistungen oder Folgeschäden, ist ausgeschlossen, soweit gesetzlich zulässig. Nicht
        ausgeschlossen ist die Haftung für rechtswidrige Absicht und grobe Fahrlässigkeit (OR Art. 100). In jedem Fall ist
        eine allfällige Haftung auf den bezahlten Betrag beschränkt.
      </P>
      <P>Für Inhalte externer Seiten, auf die verlinkt wird, sind deren Betreiber verantwortlich.</P>
      <P>Es gilt Schweizer Recht. Gerichtsstand ist, soweit gesetzlich zulässig, der Sitz des Betreibers.</P>

      <H id="datenschutz">Datenschutz</H>
      <P>Wir bearbeiten so wenig Daten wie möglich, nach dem Schweizer Datenschutzgesetz (DSG).</P>
      <P>
        <strong>Brief erstellen:</strong> Was du eingibst, wird nur zum Schreiben des Briefs an einen KI-Dienst übermittelt
        (Groq bzw. Anthropic, mit Servern u. a. in den USA) und von uns nicht gespeichert. Gib nur an, was für den Brief
        nötig ist – keine AHV-Nummer, keine Gesundheitsdetails, die nicht nötig sind.
      </P>
      <P>
        <strong>Zahlungen:</strong> laufen über Stripe. Wir sehen keine Karten- oder TWINT-Daten, nur ob bezahlt wurde.
        Bei der Fallprüfung werden deine Angaben (Name, E-Mail, Beschreibung) zur Bearbeitung per E-Mail an uns
        weitergeleitet (Versand über Resend) und nach Abschluss gelöscht.
      </P>
      <P>
        <strong>Auf deinem Gerät:</strong> gespeichert werden nur die Anzahl genutzter Briefe und eine allfällige
        Premium-Freischaltung (lokaler Speicher des Browsers), keine Werbe-Cookies.
      </P>
      <P>
        <strong>Hosting & Statistik:</strong> Vercel (Hosting, technisch nötige Server-Logs) und Vercel Analytics
        (anonyme Seitenaufrufe, ohne Cookies und ohne Profil).
      </P>
      <P>
        <strong>Deine Rechte:</strong> Auskunft, Berichtigung und Löschung kannst du jederzeit per E-Mail an{" "}
        <a href={`mailto:${OWNER.email}`} className="underline">{OWNER.email}</a> verlangen.
      </P>
      <p className="text-xs mt-12" style={{ color: "var(--ink-3)" }}>Stand: November 2026</p>
    </main>
  );
}
