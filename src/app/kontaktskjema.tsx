import Link from "next/link";
import { personvernSti } from "./innhold";
import { formAction, phoneHref, phoneNumber } from "./kontaktinnstillinger";
import { Reiseperiode } from "./reiseperiode";

export function Kontaktskjema() {
  const Skjemaramme = formAction ? "form" : "div";
  const skjemaattributter = formAction
    ? { method: "post", action: formAction, "aria-label": "Kontaktskjema", "aria-describedby": "kontakt-status" }
    : {};

  return (
    <>
      <p>Spør om pris og ledige datoer. Turen bestilles når Grethe bekrefter den.</p>
      {phoneHref && <p><a href={phoneHref}>Ring Grethe på {phoneNumber}</a></p>}

      <Skjemaramme className="contact-form" {...skjemaattributter}>
        <p className="form-note" id="kontakt-status">
          {formAction ? "Skjemaopplysningene brukes til å svare på forespørselen." : "Du kan fylle ut feltene i skissen. Innsending er stengt."}{" "}
          <Link href={personvernSti}>Les om personvern</Link>.
        </p>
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
    </>
  );
}
