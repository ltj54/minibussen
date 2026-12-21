import type { Metadata } from "next";
import Link from "next/link";
import { innhold } from "../innhold";
import { formAction, phoneHref, phoneNumber } from "../kontaktinnstillinger";

export const metadata: Metadata = {
  title: "Personvern | Minibussen",
  description: "Slik bruker Minibussen personopplysninger ved henvendelser og bestillinger.",
};

export default function Personvern() {
  const { foretak } = innhold;

  return (
    <main className="shell privacy">
      <Link href="/">Til forsiden</Link>
      <h1>Personvern</h1>
      <p>{foretak.navn}, org.nr. {foretak.organisasjonsnummer}, er behandlingsansvarlig for opplysninger du gir oss.</p>
      <dl className="practical-list">
        <div>
          <dt>Henvendelser og bestillinger</dt>
          <dd>Vi bruker kontaktopplysninger og opplysninger om turen til å svare og gi pristilbud. Når du ber om et tilbud eller bestiller, trenger vi opplysningene for å forberede eller gjennomføre avtalen. Vi svarer på andre spørsmål for å gi kundeservice. Bruk telefon for å avklare tilrettelegging.</dd>
        </div>
        <div>
          <dt>Lagring</dt>
          <dd>Vi trenger opplysningene mens vi behandler henvendelsen eller følger opp en bestilling. Regnskapsopplysninger kan måtte oppbevares lenger i henhold til regnskapsreglene.</dd>
        </div>
        {formAction && (
          <div>
            <dt>Kontaktskjema og spamvern</dt>
            <dd>Vi trenger e-postadressen din for å svare på meldingen. Navn og tidspunkt er valgfrie. FormSubmit videresender meldingen til oss på e-post og oppgir at tjenesten lagrer innsendinger i 30 dager. FormSubmit bruker Google reCAPTCHA til spamvern. <a href="https://formsubmit.co/privacy.pdf">FormSubmits personvernvilkår</a>.</dd>
          </div>
        )}
        <div>
          <dt>Besøk på forhåndsvisningen</dt>
          <dd>GitHub Pages viser forhåndsvisningen. GitHub logger IP-adressen din av sikkerhetshensyn. <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection">GitHub om logging</a>.</dd>
        </div>
        <div>
          <dt>Dine rettigheter</dt>
          <dd>Kontakt Grethe{phoneHref && <> på <a href={phoneHref}>{phoneNumber}</a></>} for å be om innsyn, retting, sletting, begrensning eller overføring av opplysninger, eller for å protestere mot behandlingen. Du kan <a href="https://www.datatilsynet.no/om-datatilsynet/kontakt-oss/klage-til-datatilsynet/">klage til Datatilsynet</a>.</dd>
        </div>
      </dl>
    </main>
  );
}
