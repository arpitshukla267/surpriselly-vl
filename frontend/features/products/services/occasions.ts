export const OCCASIONS = [
  {
    id: "birthday",
    label: "Birthday",
    href: "/occasions/birthday",
    image: "/occasions/birthday.png",
  },
  {
    id: "anniversary",
    label: "Anniversary",
    href: "/occasions/anniversary",
    image: "/occasions/anniversary.png",
  },
  {
    id: "congratulations",
    label: "Congratulations",
    href: "/occasions/congratulations",
    image: "/occasions/congratulations.png",
  },
  {
    id: "festive",
    label: "Festive",
    href: "/occasions/festive",
    image: "/occasions/festive.png",
  },
  {
    id: "corporate",
    label: "Corporate",
    href: "/occasions/corporate",
    image: "/occasions/corporate.png",
  },
  {
    id: "self-care",
    label: "Self Care",
    href: "/occasions/self-care",
    image: "/occasions/self-care.png",
  },
  {
    id: "kids",
    label: "Kids",
    href: "/occasions/kids",
    image: "/occasions/kids.png",
  },
  {
    id: "thank-you",
    label: "Thank You",
    href: "/occasions/thank-you",
    image: "/occasions/thank-you.png",
  },
  {
    id: "wedding",
    label: "Wedding",
    href: "/occasions/wedding",
    image: "/occasions/wedding.png",
  },
] as const;

export type Occasion = (typeof OCCASIONS)[number];
export type OccasionId = Occasion["id"];
