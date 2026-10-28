export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#training", label: "Teacher Training" },
  { href: "#retreats", label: "Retreats" },
  { href: "#classes", label: "Classes" },
  { href: "#reviews", label: "Reviews" },
];

export const contact = {
  email: "info@powerofnowoasis.com",
  phone: "+62 878-6153-4535",
  phoneHref: "tel:+6287861534535",
  address: "Jl. Retro Beach, Sanur Kauh, Denpasar Selatan, Bali 80224",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Power+of+Now+Oasis+Sanur+Bali",
  hours: "Open daily, 7:30 am – 6:30 pm",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/powerofnowoasis_bali/" },
  { name: "Facebook", href: "https://www.facebook.com/PowerOfNowOasis/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC27NYpg0oTKMrRN9kpCy0rg" },
] as const;

export const videos = {
  community: { id: "Yklnyc7Tepc", title: "Yoga at Power of Now Oasis" },
  graduates: { id: "tdx269ubjfM", title: "Yoga Teacher Training testimonials from our graduates" },
};

// Class prices as published by Power of Now Oasis (weekly schedule post, 2026).
export const prices = [
  {
    key: "regular",
    label: "Regular",
    rows: [
      ["Single class", "140,000"],
      ["5-class card", "650,000"],
      ["10-class card", "1,200,000"],
      ["Monthly unlimited", "2,000,000"],
    ],
  },
  {
    key: "kitas",
    label: "KITAS/KITAP",
    rows: [
      ["Single class", "120,000"],
      ["5-class card", "550,000"],
      ["10-class card", "1,000,000"],
      ["Monthly unlimited", "1,800,000"],
    ],
  },
  {
    key: "ktp",
    label: "KTP",
    rows: [
      ["Single class", "50,000"],
      ["5-class card", "225,000"],
      ["10-class card", "400,000"],
      ["Monthly unlimited", "1,200,000"],
    ],
  },
] as const;

export const reviews = [
  {
    name: "Anna BL",
    text: "The best yoga studio I've been to in over 8 years of practice. I was challenged physically and mentally, and loved the guidance on the form and feel of my asanas.",
  },
  {
    name: "I Gusti Ayu Anjani Nararya Putri",
    text: "Beautiful open-air yoga studio right by the beach! Friendly, professional teachers, and classes that feel relaxing yet energizing.",
  },
  {
    name: "Apriliana S",
    text: "Beautiful place, lovely community, great guru and calming vibes. I left my heart in this place.",
  },
  {
    name: "Marilyn Firth",
    text: "The staff are all very helpful and friendly. I love my classes with Lisa, she is so knowledgeable and patient. Perfect for experienced and beginner yogis!",
  },
];
