import { seksjoner } from "./innhold";
import { Reiseperiode } from "./reiseperiode";

const formSubmitEndpoint = process.env.MINIBUSSEN_FORMSUBMIT_ENDPOINT?.trim();
const formAction = formSubmitEndpoint?.match(/^https:\/\/formsubmit\.co\/[a-z\d_-]+\/?$/i)?.[0];

export function Kontaktskjema() {
  return (
    <section className="contact" id={seksjoner.kontakt} tabIndex={-1} aria-labelledby="kontakt-tittel">
      <div className="shell info-grid">
        <div>
          <h2 id="kontakt-tittel">Send en forespørsel</h2>
          <p>Spør om pris, ledige datoer eller om minibussen passer for turen deres. Turen er bestilt først når Grethe har bekreftet den.</p>
          <p><a href={`#${seksjoner.bestilling}`}>Bestilling på telefon</a></p>
        </div>

        <form className="contact-form" method="post" action={formAction} aria-label="Kontaktskjema" aria-describedby="kontakt-status">
          {formAction ? (
            <p className="form-note" id="kontakt-status">Opplysningene sendes via <a href="https://formsubmit.co/privacy.pdf">FormSubmit</a> og brukes til å svare på forespørselen.</p>
          ) : (
            <p className="form-note" id="kontakt-status">Kontaktskjemaet er foreløpig stengt for innsending.</p>
          )}
          <Reiseperiode />
          <fieldset disabled={!formAction}>
            <legend>Kontaktopplysninger</legend>
            <label htmlFor="kontakt-navn">Navn</label>
            <input id="kontakt-navn" name="name" autoComplete="name" maxLength={100} required />
            <label htmlFor="kontakt-epost">E-post</label>
            <input id="kontakt-epost" name="email" type="email" autoComplete="email" maxLength={254} required />
            <label htmlFor="kontakt-melding">Melding</label>
            <p className="form-note" id="kontakt-melding-hjelp">For prisforespørsler, oppgi hentested, reisemål og antall reisende. Unngå helseopplysninger og fødselsnummer.</p>
            <textarea id="kontakt-melding" name="message" rows={5} maxLength={2000} aria-describedby="kontakt-melding-hjelp" required />
            <input type="hidden" name="_subject" value="Ny forespørsel til Minibussen" />
            <button className="button" type="submit">Send forespørsel</button>
          </fieldset>
        </form>
      </div>
    </section>
  );
}
