/** Every edition of the site. Each edition links to all the others from this one list. */
export const EDITIONS = [
  { href: "/", name: "Electric" },
  { href: "/arcade", name: "Arcade" },
  { href: "/kinetic", name: "Kinetic" },
  { href: "/command", name: "Command" },
  { href: "/ide", name: "IDE" },
] as const;

export type EditionHref = (typeof EDITIONS)[number]["href"];

export const otherEditions = (current: EditionHref) => EDITIONS.filter((e) => e.href !== current);

/** Arcade used to be the home page: send its old deep links (/#/missions) to where it lives now. */
export const ARCADE_HASH_SCRIPT = "location.hash.startsWith('#/')&&location.replace('/arcade'+location.hash)";
