# Minibussen

Første nettsideforslag for minibuss og selskapskjøring fra Modum. Koden ligger i `src/app`, IntelliJ-konfigurasjonen i `.run` og GitHub Pages-oppsettet i `.github/workflows`.

## Lokal oppstart

Krever Node.js 24 og npm. Kjør `npm ci` fra prosjektroten første gang. Velg **Start Minibussen** i IntelliJ eller kjør `npm run dev`. Åpne `http://127.0.0.1:3187/`. Kjør `npm run lint` og `npm run build` før publisering. Bygget ligger i `out/`.

## Bestillingstelefon

Sett `MINIBUSSEN_BOOKING_PHONE` i `.env.local` når nummeret er godkjent for publisering. Bruk åtte norske sifre med valgfri `+47`. For GitHub Pages settes samme navn som en repository-variabel under **Settings → Secrets and variables → Actions → Variables**. Den statiske eksporten leser nummeret under bygging, og verdien blir en del av nettstedet som en klikkbar telefonlenke.

## Bil, hentesteder og vilkår

Fyll inn godkjente opplysninger i `src/app/innhold.ts`. Importer bildene fra `src/app/images/`. Sett `forsidebilde` for bildet øverst og `bilde` for bildet under «Om minibussen». Gi begge en kort alternativ tekst som beskriver motivet. Skriv inn én kapasitetsrad per godkjent oppsett, med antall rullestolplasser i bruk og antall øvrige passasjerplasser. Feltene for bagasje, hentesteder, telefontid, pris, bekreftelse, betaling, endring og foretak vises gjennom den statiske eksporten når de er fylt inn.

## Kontaktskjema

Skjemaet tar imot spørsmål og prisforespørsler. Grethe bekrefter turen separat. Ved bruk av FormSubmit, følg [aktiveringen hos FormSubmit](https://formsubmit.co/) med den godkjente mottakeradressen og testinnhold. Etter aktivering bruker du adressen med FormSubmits tilfeldige alias, på formen `https://formsubmit.co/<alias>`. Sett den som `MINIBUSSEN_FORMSUBMIT_ENDPOINT` i `.env.local` og som repository-variabel med samme navn for GitHub Pages. Uten alias kan feltene prøves i skissen med deaktivert sendeknapp. FormSubmit viser sin egen bekreftelsesside og håndterer spamkontroll.

Før bruk med kunder, avklar hvem som skal motta og slette henvendelser, og vurder leverandørens avtale og personverninformasjon. FormSubmit oppgir [30 dagers lagring](https://formsubmit.co/documentation). Send en prøveforespørsel fra det faktiske domenet og sjekk både bekreftelsen i nettleseren og at e-posten kommer fram og kan besvares.

## Publisering

Repository er https://github.com/ltj54/minibussen. GitHub Pages bruker GitHub Actions og bygger den første kontrollerte pushen til `main`. Forhåndsvisning er https://ltj54.github.io/minibussen/. En ny commit og push krever uttrykkelig bestilling fra Lars.

Kravspesifikasjon og avtaleutkast lagres lokalt i prosjektroten. Bruk `private/` for kundemateriale før det er godkjent for publisering. Skissen bruker telefonbestilling som innholdsretning. Publiseringsklart nummer, eget bilbilde og endelig tjenestebeskrivelse avklares med kunden. Ønsket produksjonsdomene er `minibussen.no`.
