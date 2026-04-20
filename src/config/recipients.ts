import type { Recipient } from "../types/payment";

export const recipients: Recipient[] = [
  {
    id: "deutsche-krebshilfe",
    name: "Deutsche Krebshilfe",
    description: "Unterstuetzt Forschung, Beratung und Hilfe fuer Menschen mit Krebs.",
    iban: "DE00 0000 0000 0000 0000 01",
    shortName: "DK",
    accentClass: "bg-teal-700",
  },
  {
    id: "unicef",
    name: "UNICEF",
    description: "Setzt sich weltweit fuer Kinderrechte, Bildung und Gesundheit ein.",
    iban: "DE00 0000 0000 0000 0000 02",
    shortName: "UN",
    accentClass: "bg-sky-600",
  },
  {
    id: "nabu",
    name: "NABU",
    description: "Engagiert sich fuer Artenvielfalt, Naturschutz und lebendige Lebensraeume.",
    iban: "DE00 0000 0000 0000 0000 03",
    shortName: "NA",
    accentClass: "bg-lime-700",
  },
];
