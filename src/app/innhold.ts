import type { StaticImageData } from "next/image";

export const seksjoner = {
  innhold: "innhold",
  turer: "turer",
  kontakt: "kontakt",
  minibussen: "minibussen",
  bestilling: "bestilling",
  praktisk: "praktisk",
  personvern: "personvern",
} as const;

type Kapasitet = {
  rullestolplasser: number;
  passasjerseter: number;
};

type Bilde = { fil: StaticImageData; alt: string };

type MinibussInnhold = {
  forsidebilde?: Bilde;
  bilde?: Bilde;
  modell?: { navn: string; bekreftet: boolean };
  maksPassasjerer?: number;
  kapasitet?: Kapasitet[];
  omBagasje?: string;
  omHenting?: string;
  telefontid?: string;
  omPris?: string;
  omBekreftelse?: string;
  omBetaling?: string;
  omFaktura?: string;
  omEndring?: string;
  foretak: { navn: string; organisasjonsnummer: string; epost?: string };
};

export const innhold: MinibussInnhold = {
  modell: { navn: "Mercedes-Benz Sprinter 519 CDI", bekreftet: false },
  maksPassasjerer: 16,
  omHenting: "Vi har base i Åmot i Modum. Ring for å avtale henting og spør om turer til for eksempel Drammen, Kongsberg, Hønefoss eller Gardermoen. Lengre turer til blant annet Vestlandet avtales på forhånd.",
  foretak: {
    navn: "Frk. Johannessen Persontransport",
    organisasjonsnummer: "938 935 610",
  },
};
