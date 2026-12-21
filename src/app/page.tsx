import Image from "next/image";
import { innhold, seksjoner } from "./innhold";
import { formAction, Kontaktskjema } from "./kontaktskjema";

const phoneDigits = process.env.MINIBUSSEN_BOOKING_PHONE
  ?.replace(/\s/g, "")
  .match(/^(?:\+47)?([2-9]\d{7})$/)?.[1];
const phoneNumber = phoneDigits?.match(/^[49]/)
  ? phoneDigits.replace(/^(\d{3})(\d{2})(\d{3})$/, "$1 $2 $3")
  : phoneDigits?.replace(/(\d{2})(?=\d)/g, "$1 ");
const phone = phoneDigits ? `+47${phoneDigits}` : undefined;
const phoneHref = phone ? `tel:${phone}` : undefined;
const { bilde, forsidebilde, foretak } = innhold;

const virksomhetsdata = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Minibussen",
  legalName: foretak.navn,
  description: "Minibuss med sjåfør for selskap, utflukter og lengre turer.",
  telephone: phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Åmot",
    addressRegion: "Buskerud",
    addressCountry: "NO",
  },
  areaServed: { "@type": "AdministrativeArea", name: "Modum" },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Organisasjonsnummer",
    value: foretak.organisasjonsnummer.replace(/\s/g, ""),
  },
};

const turer = [
  {
    title: "Selskap og arrangement",
    description: "Transport til bryllup og andre selskaper. Dere kan avtale hjemreise samtidig.",
  },
  {
    title: "Lokale og lengre turer",
    description: "Utflukter og gruppeturer fra Modum, med stopp og retur etter avtale.",
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(virksomhetsdata).replace(/</g, String.raw`\u003c`) }} />
      <a className="skip" href={`#${seksjoner.innhold}`}>Hopp til innhold</a>
      <div className="preview-status">
        <p className="shell">WIP – under arbeid</p>
      </div>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href={`#${seksjoner.innhold}`}>Minibussen</a>
          <div className="header-actions">
            {phoneHref && (
              <a className="button header-call" href={phoneHref} aria-label={`Ring Grethe ${phoneNumber}`}>
                Ring<span className="header-call-details"> Grethe · {phoneNumber}</span>
              </a>
            )}
            <fieldset className="language-picker">
              <legend>Språk</legend>
              <div className="language-options">
                <span aria-current="true" title="Norsk">NO</span>
                <button type="button" disabled aria-label="EN – engelsk" title="Engelsk kommer senere">EN</button>
              </div>
            </fieldset>
          </div>
          <nav className="site-nav" aria-label="Hovedmeny">
            <a href={`#${seksjoner.turer}`}>Turer</a>
            <a href={`#${seksjoner.minibussen}`}>Om bilen</a>
            <a href={`#${seksjoner.praktisk}`}>Pris og info</a>
            <a href={`#${seksjoner.bestilling}`}>Bestilling</a>
          </nav>
        </div>
      </header>

      <main id={seksjoner.innhold} tabIndex={-1}>
        <section className="hero" aria-labelledby="forside-tittel">
          <div className="shell hero-inner">
            <div>
              <h1 id="forside-tittel">Minibuss med sjåfør fra Modum</h1>
              <p className="lead">Selskapskjøring, utflukter og lengre turer med base i Åmot.</p>
              <div className="hero-contact">
                <p>Bestilling hos Grethe Hidle Johannessen</p>
                {phoneHref ? (
                  <a className="button hero-call" href={phoneHref}>Ring Grethe <span>{phoneNumber}</span></a>
                ) : (
                  <a href={`#${seksjoner.bestilling}`}>Telefonbestilling</a>
                )}
                <p><a href={`#${seksjoner.kontakt}`}>Send en forespørsel</a></p>
              </div>
            </div>
            <div className="photo-slot hero-photo">
              {forsidebilde ? (
                <Image src={forsidebilde.fil} alt={forsidebilde.alt} loading="eager" fetchPriority="high" />
              ) : (
                <p>Forsidebilde kommer</p>
              )}
            </div>
          </div>
        </section>

        <section className="shell info-grid" id={seksjoner.turer} tabIndex={-1} aria-labelledby="tur-tittel">
          <h2 id="tur-tittel">Turer med minibuss</h2>
          <div>
            <ul className="tour-list">
              {turer.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
            <div className="pickup">
              <h3>Hentested og reisemål</h3>
              <p>{innhold.omHenting ?? "Oppgi ønsket hentested når du ringer. Grethe bekrefter om hun kan hente dere der."}</p>
            </div>
          </div>
        </section>

        <Kontaktskjema />

        <section className="vehicle" id={seksjoner.minibussen} tabIndex={-1} aria-labelledby="minibuss-tittel">
          <div className="shell info-grid">
            <div>
              <h2 id="minibuss-tittel">Om minibussen</h2>
              {innhold.modell && (
                <p>
                  <strong>{innhold.modell.navn}</strong>
                  {!innhold.modell.bekreftet && " er modellforslaget i denne skissen."}
                </p>
              )}
              <div className="photo-slot vehicle-photo">
                {bilde ? <Image src={bilde.fil} alt={bilde.alt} /> : <p>Bilde av minibussen kommer</p>}
              </div>
            </div>
            <div className="vehicle-details">
              {innhold.kapasitet?.length ? (
                <table>
                  <caption>Plasser i minibussen</caption>
                  <thead>
                    <tr>
                      <th scope="col">Rullestolplasser i bruk</th>
                      <th scope="col">Øvrige passasjerplasser</th>
                    </tr>
                  </thead>
                  <tbody>
                    {innhold.kapasitet.map(({ rullestolplasser, passasjerseter }) => (
                      <tr key={rullestolplasser}>
                        <th scope="row">{rullestolplasser}</th>
                        <td>{passasjerseter}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <>
                  <h3>Seter</h3>
                  {innhold.maksPassasjerer && <p>Opptil {innhold.maksPassasjerer} passasjerer uten rullestoler om bord.</p>}
                </>
              )}
              <h3>Rullestol</h3>
              <p>Si fra om stolen er manuell eller elektrisk, og om du skal sitte i den under turen. Grethe avklarer rampe eller heis, fastspenning og hvor mange andre som kan sitte på.</p>
              <h3>Bagasje</h3>
              <p>{innhold.omBagasje ?? "Nevn store kofferter eller annet plasskrevende utstyr når du ringer, så avklarer dere hva det er plass til."}</p>
            </div>
          </div>
        </section>

        <section className="shell info-grid" id={seksjoner.praktisk} tabIndex={-1} aria-labelledby="praktisk-tittel">
          <h2 id="praktisk-tittel">Pris og info</h2>
          <dl className="practical-list">
            <div>
              <dt>Pris</dt>
              <dd>{innhold.omPris ?? "Grethe gir deg pris før du bestiller. Oppgi stopp, retur og eventuell ventetid når du ber om pris."}</dd>
            </div>
            <div>
              <dt>Bestillingsbekreftelse</dt>
              <dd>{innhold.omBekreftelse ?? "Turen er bestilt når Grethe har bekreftet den på SMS eller e-post."}</dd>
            </div>
            <div>
              <dt>Betaling for privatkunder</dt>
              <dd>{innhold.omBetaling ?? "Grethe opplyser om betalingsmåte når dere avtaler turen."}</dd>
            </div>
            <div>
              <dt>Faktura for bedrifter</dt>
              <dd>{innhold.omFaktura ?? "Avklar faktura ved bestilling. Ha organisasjonsnummer og eventuell fakturareferanse klar."}</dd>
            </div>
            <div>
              <dt>Endring og avbestilling</dt>
              <dd>{innhold.omEndring ?? "Ring Grethe så snart du vet at du må endre eller avbestille. Frist og eventuelt gebyr opplyses i bestillingsbekreftelsen."}</dd>
            </div>
          </dl>
        </section>

        <section className="booking" id={seksjoner.bestilling} tabIndex={-1} aria-labelledby="bestilling-tittel">
          <div className="shell info-grid">
            <div>
              <h2 id="bestilling-tittel">Bestill på telefon</h2>
              {phoneHref ? (
                <p><a className="booking-number" href={phoneHref}>{phoneNumber}</a></p>
              ) : (
                <p>Bestillingsnummeret kommer her før lansering.</p>
              )}
              {phoneHref && innhold.telefontid && <p>{innhold.telefontid}</p>}
            </div>
            <div>
              <h3>Ha dette klart når du ringer</h3>
              <ul className="booking-list">
                <li>Dato, hentetid og eventuelt tidspunkt dere må være framme</li>
                <li>Hentested, reisemål og stopp underveis</li>
                <li>Ønsket returtid og eventuell ventetid</li>
                <li>Antall reisende og behov for rullestolplass</li>
                <li>Type bagasje eller utstyr, for eksempel kofferter eller barnevogn</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="shell info-grid privacy" id={seksjoner.personvern} tabIndex={-1} aria-labelledby="personvern-tittel">
          <h2 id="personvern-tittel">Personvern</h2>
          <div>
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
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <div>
            <span className="brand">Minibussen</span>
            <address>
              {phoneHref && <a href={phoneHref}>{phoneNumber}</a>}
              {foretak.epost && <a href={`mailto:${foretak.epost}`}>{foretak.epost}</a>}
              <span>{foretak.navn} · Org.nr. {foretak.organisasjonsnummer}</span>
            </address>
          </div>
          <p><a href={`#${seksjoner.personvern}`}>Personvern</a>. Vi bruker opplysningene til å svare på henvendelser og følge opp bestillinger.</p>
        </div>
      </footer>
    </>
  );
}
