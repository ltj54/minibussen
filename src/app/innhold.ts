import type { StaticImageData } from "next/image";

export const seksjoner = {
  innhold: "innhold",
  turer: "turer",
  kontakt: "kontakt",
  minibussen: "minibussen",
  bestilling: "bestilling",
  praktisk: "praktisk",
} as const;

type Kapasitet = {
  rullestolplasser: number;
  passasjerseter: number;
};

type MinibussInnhold = {
  bilde?: { fil: StaticImageData; alt: string };
  modell?: { navn: string; bekreftet: boolean };
  maksPassasjerer?: number;
  kapasitet?: Kapasitet[];
  omBagasje?: string;
  omHenting?: string;
  telefontid?: string;
  omPris?: string;
  omBekreftelse?: string;
  omBetaling?: string;
  omEndring?: string;
  foretak?: { navn: string; organisasjonsnummer: string };
};

export const innhold: MinibussInnhold = {
  modell: { navn: "Mercedes-Benz Sprinter 519 CDI", bekreftet: false },
  maksPassasjerer: 16,
  omHenting: "Minibussen har base i Åmot i Modum. Ring Grethe for å avtale hentested. Lengre turer, for eksempel til Vestlandet, avtales på forhånd.",
  foretak: {
    navn: "Frk. Johannessen Persontransport",
    organisasjonsnummer: "938 935 610",
  },
};
