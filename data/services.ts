export interface PracticeService {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const PRACTICE_HEADING = "Crafting Experiences through Paint.";

export const PRACTICE_SERVICES: PracticeService[] = [
  {
    id: "original-paintings",
    number: "01",
    title: "Original Paintings",
    description: "Available works on canvas and panel.",
  },
  {
    id: "commissions",
    number: "02",
    title: "Commissions",
    description: "Custom paintings for homes, offices and collectors.",
  },
  {
    id: "exhibitions",
    number: "03",
    title: "Exhibitions",
    description: "Solo and group presentations in gallery and cultural spaces.",
  },
  {
    id: "large-scale-murals",
    number: "04",
    title: "Large-Scale & Mural Work",
    description: "Paintings and murals for public and private spaces.",
  },
  {
    id: "workshops",
    number: "05",
    title: "Art Classes & Workshops",
    description: "Teaching programs and studio sessions at Atelier.",
  },
];
