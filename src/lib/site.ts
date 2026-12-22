// Values marked CONFIRM are placeholders Jayden still needs to check or supply.

export const site = {
  name: "The Exercise Project",
  shortName: "TEP",
  tagline: "Individualised by design. Stronger by nature.",
  description:
    "Small-group training in Sutherland, NSW, where everyone follows their own program, written for them, with hands-on coaching every session.",
  venue: "Royston Medicine and Movement",
  suburb: "Sutherland NSW",
  // CONFIRM: full street address
  address: "Royston Medicine and Movement, Sutherland NSW 2232",
  addressNote: "About 1 minute from Sutherland station",
  mapQuery: "Sutherland NSW 2232",
  // CONFIRM: phone, email, Instagram handle
  phone: "04XX XXX XXX",
  email: "hello@theexerciseproject.com.au",
  instagram: "theexerciseproject",
  classTimes: [
    { day: "Monday", time: "7:00–8:15 pm" },
    { day: "Thursday", time: "7:00–8:15 pm" },
  ],
  resumeDate: "Monday 18 January 2027",
  classCap: "8–10",
} as const;

export const prices = {
  assessment: 120,
  runThrough: 80,
  casual: 20,
  programUpdate: 80,
  packageOnce: 190,
  packageTwice: 380,
  online: 80,
  familyDiscount: "20%",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How TEP works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/learn", label: "Learn" },
  { href: "/contact", label: "Contact" },
] as const;

// CONFIRM: placeholder Mindbody booking URL
export const bookingHref = "https://www.mindbodyonline.com/explore/locations/jungle-five-dock";
export const chatHref = "https://www.mindbodyonline.com/explore/locations/jungle-five-dock";
