"use client";

import { useState } from "react";

export function Reiseperiode() {
  const [fra, setFra] = useState("");
  const [til, setTil] = useState("");
  const feilRekkefolge = fra && til && Date.parse(`${til}Z`) < Date.parse(`${fra}Z`);

  return (
    <fieldset className="reiseperiode" aria-describedby="kontakt-reiseperiode-hjelp">
      <legend>Dato og klokkeslett</legend>
      <p className="form-note" id="kontakt-reiseperiode-hjelp">Valgfritt. Oppgi både fra og til i norsk tid, eller la begge feltene stå tomme.</p>
      <div className="reiseperiode-datoer">
        <div>
          <label htmlFor="kontakt-fra">Fra</label>
          <input id="kontakt-fra" name="fra" type="datetime-local" value={fra} onChange={(event) => setFra(event.target.value)} required={Boolean(til)} />
        </div>
        <div>
          <label htmlFor="kontakt-til">Til</label>
          <input
            id="kontakt-til"
            name="til"
            type="datetime-local"
            value={til}
            onChange={(event) => setTil(event.target.value)}
            min={fra || undefined}
            required={Boolean(fra)}
            aria-invalid={feilRekkefolge || undefined}
            aria-describedby={feilRekkefolge ? "kontakt-til-feil" : undefined}
          />
        </div>
      </div>
      <p className="form-note form-error" id="kontakt-til-feil" aria-live="polite">
        {feilRekkefolge && "Velg et sluttidspunkt som er likt eller senere enn starttidspunktet."}
      </p>
    </fieldset>
  );
}
