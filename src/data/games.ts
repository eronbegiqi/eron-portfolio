/** Things people can sign up to test. The first one is shown largest in the form. */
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
    cover: "/games/chalkline-club.webp",
  },
  {
    slug: "rustys-claw",
    title: "Rusty’s Claw",
    status: "Test opens soon",
    cover: "/games/rustys-claw.webp",
  },
  {
    slug: "waddlejet",
    title: "Waddlejet",
    status: "Coming soon",
    cover: "/games/waddlejet-card.webp",
  },
  {
    slug: "paper-gulp",
    title: "Paper Gulp",
    status: "Coming soon",
    cover: "/games/paper-gulp-card.webp",
  },
  {
    slug: "dailyme",
    title: "DailyMe",
    status: "Coming soon",
    cover: "/games/dailyme.webp",
  },
];
