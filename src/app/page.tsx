import Image from "next/image";
import landevei from "./images/landevei.webp";
import { innhold, seksjoner } from "./innhold";
import { Kontaktskjema } from "./kontaktskjema";

const phoneDigits = process.env.MINIBUSSEN_BOOKING_PHONE
  ?.replace(/\s/g, "")
  .match(/^(?:\+47)?([2-9]\d{7})$/)?.[1];
const phoneNumber = phoneDigits?.match(/^[49]/)
  ? phoneDigits.replace(/^(\d{3})(\d{2})(\d{3})$/, "$1 $2 $3")
  : phoneDigits?.replace(/(\d{2})(?=\d)/g, "$1 ");
const phoneHref = phoneDigits ? `tel:+47${phoneDigits}` : undefined;
const bilbilde = innhold.bilde;

const turer = [
  {
    title: "Selskap og arrangement",
    description: "Transport til bryllup og andre selskaper. Dere kan avtale hjemreise samtidig.",
  },
  {
    title: "Lokale og lengre turer",
    description: "Kjøring fra Modum til lokale reisemål og på lengre turer. Avtal hentested, stopp og eventuell retur med Grethe.",
  },
  {
    title: "Plass til rullestol",
    description: "Si fra hvis noen i følget reiser med rullestol, så kan Grethe sjekke at minibussen passer for hele gruppen.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip" href={`#${seksjoner.innhold}`}>Hopp til innhold</a>
      <div className="preview-status">
        <p className="shell">WIP – under arbeid</p>
      </div>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href={`#${seksjoner.innhold}`}>Minibussen<span aria-hidden="true">.</span></a>
          <nav aria-label="Hovedmeny">
            <a href={`#${seksjoner.turer}`}>Turer</a>
            <a href={`#${seksjoner.kontakt}`}>Kontakt</a>
            <a href={`#${seksjoner.minibussen}`}>Om bilen</a>
            <a href={`#${seksjoner.bestilling}`}>Bestilling</a>
            <a href={`#${seksjoner.praktisk}`}>Praktisk info</a>
          </nav>
          <fieldset className="language-picker">
            <legend>Språk</legend>
            <div className="language-options">
              <span aria-current="true" title="Norsk">NO</span>
              <button type="button" disabled aria-label="Engelsk" title="Engelsk kommer senere">EN</button>
            </div>
          </fieldset>
        </div>
      </header>

      <main id={seksjoner.innhold} tabIndex={-1}>
        <section className="hero" aria-labelledby="forside-tittel">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <h1 id="forside-tittel">Minibuss med sjåfør fra Modum</h1>
              <p className="lead">For selskap, utflukter og lengre turer. Avtal tid, pris og plass direkte med Grethe.</p>
              {phoneHref ? (
                <a className="button" href={phoneHref}>Ring Grethe <span>{phoneNumber}</span></a>
              ) : (
                <a className="button" href={`#${seksjoner.bestilling}`}>Telefonbestilling</a>
              )}
            </div>
            <div className="hero-photo">
              <Image src={bilbilde?.fil ?? landevei} alt={bilbilde?.alt ?? ""} loading="eager" fetchPriority="high" />
            </div>
          </div>
        </section>

        <section className="shell tour-section" id={seksjoner.turer} tabIndex={-1} aria-labelledby="tur-tittel">
          <h2 id="tur-tittel">Turer med minibuss</h2>
          <div className="tour-grid">
            {turer.map(({ title, description }) => (
              <div className="tour" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className="pickup">
            <h3>Hentested</h3>
            <p>{innhold.omHenting ?? "Oppgi ønsket hentested når du ringer. Grethe bekrefter om hun kan hente dere der."}</p>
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
              <p>Oppgi hvor mange som skal sitte i bilen, hvor mange som reiser i rullestol og hva dere har med av bagasje.</p>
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
                  <h3>Seter og rullestolplass</h3>
                  {innhold.maksPassasjerer && <p>Opptil {innhold.maksPassasjerer} passasjerer uten rullestoler om bord.</p>}
                  <p>Grethe sjekker hvor mange som kan reise sammen når dere trenger rullestolplass.</p>
                </>
              )}
              <h3>Bagasje</h3>
              <p>{innhold.omBagasje ?? "Nevn store kofferter eller annet plasskrevende utstyr når du ringer, så avklarer dere hva det er plass til."}</p>
            </div>
          </div>
        </section>

        <section className="booking" id={seksjoner.bestilling} tabIndex={-1} aria-labelledby="bestilling-tittel">
          <div className="shell booking-inner">
            <div>
              <h2 id="bestilling-tittel">Bestill på telefon</h2>
              <p>Grethe sjekker om minibussen er ledig og gir deg pris for turen.</p>
              {phoneHref ? (
                <a className="button" href={phoneHref}>Ring Grethe <span>{phoneNumber}</span></a>
              ) : (
                <p className="booking-note">Bestillingsnummeret kommer her før lansering.</p>
              )}
              {phoneHref && innhold.telefontid && <p className="booking-note">{innhold.telefontid}</p>}
            </div>
            <div className="booking-list">
              <h3>Opplysninger ved bestilling</h3>
              <ul>
                <li>Dato og ønsket hentetid</li>
                <li>Hentested, reisemål og eventuell retur</li>
                <li>Antall reisende</li>
                <li>Behov for rullestolplass eller ekstra bagasjeplass</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="shell info-grid" id={seksjoner.praktisk} tabIndex={-1} aria-labelledby="praktisk-tittel">
          <h2 id="praktisk-tittel">Pris og praktisk info</h2>
          <dl className="practical-list">
            <div>
              <dt>Hvordan får jeg pris?</dt>
              <dd>{innhold.omPris ?? "Grethe gir deg pris når dere har gått gjennom turen. Oppgi gjerne retur og eventuelle stopp når du ringer."}</dd>
            </div>
            <div>
              <dt>Hvordan vet jeg at turen er bestilt?</dt>
              <dd>{innhold.omBekreftelse ?? "Avtal med Grethe når turen regnes som bestilt, og hvordan du får bekreftelsen."}</dd>
            </div>
            <div>
              <dt>Hvordan betaler jeg?</dt>
              <dd>{innhold.omBetaling ?? "Avklar betalingsmåte når dere avtaler turen. Si fra hvis du trenger faktura."}</dd>
            </div>
            <div>
              <dt>Hva hvis jeg må endre eller avbestille?</dt>
              <dd>{innhold.omEndring ?? "Ring Grethe så snart som mulig. Avklar vilkår for endring og avbestilling når dere avtaler turen."}</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <span className="brand">Minibussen<span aria-hidden="true">.</span></span>
          {innhold.foretak && <span>{innhold.foretak.navn} · Org.nr. {innhold.foretak.organisasjonsnummer}</span>}
          <span>Modum, Buskerud</span>
        </div>
      </footer>
    </>
  );
}
