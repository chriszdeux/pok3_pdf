export interface Generation {
  id: number;
  name: string;
  region: string;
  start: number;
  end: number;
  year: string;
}

export const GENERATIONS: Generation[] = [
  {
    id: 1,
    name: "Gen 1: Kanto",
    region: "KANTO",
    start: 1,
    end: 151,
    year: "1996",
  },
  {
    id: 2,
    name: "Gen 2: Johto",
    region: "JOHTO",
    start: 152,
    end: 251,
    year: "1999",
  },
  {
    id: 3,
    name: "Gen 3: Hoenn",
    region: "HOENN",
    start: 252,
    end: 386,
    year: "2002",
  },
  {
    id: 4,
    name: "Gen 4: Sinnoh",
    region: "SINNOH",
    start: 387,
    end: 493,
    year: "2006",
  },
  {
    id: 5,
    name: "Gen 5: Unova",
    region: "UNOVA",
    start: 494,
    end: 649,
    year: "2010",
  },
  {
    id: 6,
    name: "Gen 6: Kalos",
    region: "KALOS",
    start: 650,
    end: 721,
    year: "2013",
  },
  {
    id: 7,
    name: "Gen 7: Alola",
    region: "ALOLA",
    start: 722,
    end: 809,
    year: "2016",
  },
  {
    id: 8,
    name: "Gen 8: Galar",
    region: "GALAR",
    start: 810,
    end: 905,
    year: "2019",
  },
  {
    id: 9,
    name: "Gen 9: Paldea",
    region: "PALDEA",
    start: 906,
    end: 1025,
    year: "2022",
  },
];

export const CARDS_PER_PAGE = 9;
export const PDF_COOLDOWN_SECONDS = 30;
