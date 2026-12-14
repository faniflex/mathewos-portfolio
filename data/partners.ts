export interface PartnerLogo {
  id: string;
  name: string;
  role: string;
  logo: string;
}

/* TODO: Replace placeholder partner names & SVG marks with confirmed gallery/partner logos */
export const PARTNERS: PartnerLogo[] = [
  {
    id: "partner-01",
    name: "Gallery Placeholder I",
    role: "Exhibition Space",
    logo: "/Partners/partner-01.svg",
  },
  {
    id: "partner-02",
    name: "Cultural Foundation II",
    role: "Residency Partner",
    logo: "/Partners/partner-02.svg",
  },
  {
    id: "partner-03",
    name: "Contemporary Arts III",
    role: "Group Showcase",
    logo: "/Partners/partner-03.svg",
  },
  {
    id: "partner-04",
    name: "Atelier Collective IV",
    role: "Studio Collaboration",
    logo: "/Partners/partner-04.svg",
  },
  {
    id: "partner-05",
    name: "Pavilion Project V",
    role: "Solo Presentation",
    logo: "/Partners/partner-05.svg",
  },
  {
    id: "partner-06",
    name: "Print & Paper VI",
    role: "Edition House",
    logo: "/Partners/partner-06.svg",
  },
];
