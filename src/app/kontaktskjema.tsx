import { seksjoner } from "./innhold";
import { Reiseperiode } from "./reiseperiode";

const formSubmitEndpoint = process.env.MINIBUSSEN_FORMSUBMIT_ENDPOINT?.trim();
export const formAction = formSubmitEndpoint?.match(/^https:\/\/formsubmit\.co\/[a-z\d_-]+\/?$/i)?.[0];

export function Kontaktskjema() {
  const Skjemaramme = formAction ? "form" : "div";
  const skjemaattributter = formAction
    ? { method: "post", action: formAction, "aria-label": "Kontaktskjema", "aria-describedby": "kontakt-status" }
    : {};

  return (
    <section className="contact" id={seksjoner.kontakt} tabIndex={-1} aria-labelledby="kontakt-tittel">
      <div className="shell info-grid">
        <div>
          <h2 id="kontakt-tittel">Send en forespørsel</h2>
          <p>Spør om pris og ledige datoer. Bestillingen gjelder fra du får bekreftelse fra Grethe.</p>
          <p><a href={`#${seksjoner.bestilling}`}>Bestilling på telefon</a></p>
        </div>

        <Skjemaramme className="contact-form" {...skjemaattributter}>
          {formAction ? (
            <p className="form-note" id="kontakt-status">Skjemaopplysningene brukes til å svare på forespørselen. <a href={`#${seksjoner.personvern}`}>Les om personvern</a>.</p>
          ) : (
            <p className="form-note" id="kontakt-status">Du kan fylle ut feltene i skissen. Innsending er stengt.</p>
          )}
          <Reiseperiode />
          <fieldset>
            <legend>Kontaktopplysninger</legend>
            <label htmlFor="kontakt-navn">Navn (valgfritt)</label>
            <input id="kontakt-navn" name="name" autoComplete="name" maxLength={100} />
            <label htmlFor="kontakt-epost">E-post (obligatorisk)</label>
            <input id="kontakt-epost" name="email" type="email" autoComplete="email" maxLength={254} required />
            <label htmlFor="kontakt-melding">Melding (obligatorisk)</label>
            <p className="form-note" id="kontakt-melding-hjelp">For prisforespørsler, oppgi hentested, reisemål og antall reisende. Unngå helseopplysninger og fødselsnummer.</p>
            <textarea id="kontakt-melding" name="message" rows={5} maxLength={2000} aria-describedby="kontakt-melding-hjelp" required />
            {formAction && <input type="hidden" name="_subject" value="Ny forespørsel til Minibussen" />}
            <button className="button" type="submit" disabled={!formAction}>Send forespørsel</button>
          </fieldset>
        </Skjemaramme>
      </div>
    </section>
  );
}
