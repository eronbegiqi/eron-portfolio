export interface Game {
  slug: string;
  title: string;
  status: string;
  /** Picture on the card in the signup form. The card shows only the name until the file exists. */
  cover: string;
}

export const games: Game[] = [
  {
    slug: "chalkline",
    title: "Chalkline",
    status: "Looking for testers now",
    cover: "/games/chalkline-rack.webp",
  },
  {
    slug: "rustys-claw",
    title: "Rusty’s Claw",
    status: "Coming soon",
    cover: "/games/rustys-claw.webp",
  },
];
