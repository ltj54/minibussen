# Minibussen

Første nettsideforslag for minibuss og selskapskjøring fra Modum. Koden ligger i `src/app`, IntelliJ-konfigurasjonen i `.run` og GitHub Pages-oppsettet i `.github/workflows`.

## Lokal oppstart

Krever Node.js 24 og npm. Kjør `npm ci` fra prosjektroten første gang. Velg **Start Minibussen** i IntelliJ eller kjør `npm run dev`. Åpne `http://127.0.0.1:3187/minibussen/`. Kjør `npm run lint` og `npm run build` før publisering. Bygget ligger i `out/`.

## Publisering

Repository er https://github.com/ltj54/minibussen. GitHub Pages bruker GitHub Actions og bygger den første kontrollerte pushen til `main`. Forhåndsvisning er https://ltj54.github.io/minibussen/. En ny commit og push krever uttrykkelig bestilling fra Lars.

Kravspesifikasjon og avtaleutkast lagres lokalt i prosjektroten. Bruk `private/` for kundemateriale før det er godkjent for publisering. Skissen bruker telefonbestilling som innholdsretning. Publiseringsklart nummer, eget bilbilde og endelig tjenestebeskrivelse avklares med kunden. Ønsket produksjonsdomene er `minibussen.no`.
