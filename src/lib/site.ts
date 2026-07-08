export const site = {
  name: "American Fireplaces",
  tagline: "Premium Hearth & Outdoor Living · Sevierville, TN",
  description:
    "American Fireplaces has designed and installed premium fireplaces, stoves, inserts, mantels, and outdoor kitchens in the Smoky Mountains since 1990. Visit our Sevierville, TN showroom.",
  url: "https://american-fireplaces.example.com",
  founded: 1990,
  founder: "Mike Cruze",
  phone: "(865) 429-3377",
  phoneHref: "tel:+18654293377",
  address: {
    street: "241 W Main Street",
    city: "Sevierville",
    state: "TN",
    zip: "37862",
  },
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=American+Fireplaces+241+W+Main+St+Sevierville+TN+37862",
  hours: [
    { days: "Monday – Friday", time: "9:00 am – 5:00 pm" },
    { days: "Saturday", time: "9:00 am – 1:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
  serviceArea:
    "East Tennessee & Western North Carolina — Sevierville, Pigeon Forge, Gatlinburg, Knoxville & beyond",
  brands: [
    "Heat & Glo",
    "Quadra-Fire",
    "Kozy Heat",
    "Fireplace X",
    "Fire Magic",
    "The Outdoor GreatRoom Co.",
    "ProVia Stone",
  ],
} as const;

export const nav = [
  { label: "Our Story", href: "/about" },
  { label: "Collection", href: "/collection" },
  { label: "Process", href: "/about#process" },
  { label: "Showroom", href: "/visit" },
] as const;
