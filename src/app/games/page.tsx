import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { games } from "@/data/games";
import { imageExists } from "@/lib/image-exists";
import { cn } from "@/lib/utils";
import TesterForm from "./TesterForm";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const title = "Play my games before they launch";
const description =
  "Eron Begiqi is building Android games and looking for testers. Join the list to play Chalkline and Rusty’s Claw early.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eronworks.xyz"),
  title: `${title} | Eron Begiqi`,
  description,
  alternates: { canonical: "/games" },
  openGraph: { title, description, url: "/games", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const RUSTY_COVER = "/games/rustys-claw.webp";

const steps = [
  {
    title: "Leave your email.",
    text: "Use the Google account on your phone, because Google Play only opens the test for that address.",
  },
  { title: "Get your link.", text: "When a test opens, I email you the Google Play link to install the game." },
  {
    title: "Play and tell me.",
    text: "Please stay in the test for at least 14 days. Bugs, boring parts, anything confusing: I want to hear it.",
  },
];

const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-10";
const display = "font-extrabold tracking-[-0.022em] [font-stretch:118%]";
const h2 = cn(display, "text-[clamp(34px,4.4vw,56px)] leading-none");
const shot = "block h-auto w-full rounded-[14px]";
const footLink =
  "inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffc21a]";

export default function GamesPage() {
  const rustyCover = imageExists(RUSTY_COVER);

  return (
    <div className={cn(archivo.className, "bg-white text-lg leading-normal text-[#10131c]")}>
      <main>
        <section className="bg-[#0b3f9f] text-white">
          <div className={cn(wrap, "pb-8 pt-6 sm:pb-16")}>
            <Link
              href="/"
              className="inline-block py-2.5 font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffc21a]"
            >
              Eron Begiqi
            </Link>
            <div className="grid items-center gap-x-8 gap-y-8 pt-7 md:grid-cols-2 lg:pt-12">
              <div className="flex flex-col items-start gap-6">
                <h1 className={cn(display, "text-[clamp(38px,5.2vw,68px)] leading-[0.98]")}>{title}</h1>
                <p className="max-w-[460px] text-[21px] leading-[1.45] text-pretty">
                  I’m building Android games and I need people to play them early and tell me what’s wrong with them.
                </p>
                <a
                  href="#join"
                  className="inline-flex min-h-14 items-center rounded-[10px] bg-[#ffc21a] px-7 text-[19px] font-bold text-[#10131c] transition-colors hover:bg-[#ffd050] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  Become a tester
                </a>
                <p className="text-base">Android first. iPhone may follow.</p>
              </div>
              <Image
                src="/games/chalkline-rack.webp"
                alt="A full rack of pool balls on blue cloth, from Chalkline"
                width={640}
                height={525}
                preload
                sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, 92vw"
                className={shot}
              />
            </div>
          </div>
        </section>

        <section className={cn(wrap, "py-14 sm:py-24")}>
          <div className="grid items-center gap-x-16 gap-y-6 md:grid-cols-2">
            <div className="flex items-center gap-5">
              <Image src="/games/chalkline-crest.webp" alt="" width={92} height={92} className="size-[clamp(72px,8vw,92px)]" />
              <div>
                <h2 className={h2}>Chalkline</h2>
                <p className="mt-2 font-semibold text-[#0b3f9f]">Looking for testers now</p>
              </div>
            </div>
            <p className="text-xl text-pretty">
              3D pool and snooker built on real ball physics. Spin, cushions and jump shots behave the way they do on a
              table.
            </p>
          </div>
          <Image
            src="/games/chalkline-club.webp"
            alt="Chalkline: lining up a shot on a blue 8-ball table in the club room"
            width={1920}
            height={1080}
            sizes="(min-width: 1200px) 1120px, 94vw"
            className={cn(shot, "mt-10")}
          />
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Image
              src="/games/chalkline-arena.webp"
              alt="Chalkline: a snooker match in the arena"
              width={1920}
              height={1080}
              sizes="(min-width: 1200px) 550px, (min-width: 640px) 46vw, 94vw"
              className={shot}
            />
            <Image
              src="/games/chalkline-top.webp"
              alt="Chalkline: a red 9-ball table seen from above"
              width={1920}
              height={1080}
              sizes="(min-width: 1200px) 550px, (min-width: 640px) 46vw, 94vw"
              className={shot}
            />
          </div>
          <p className="mt-7 max-w-[720px] text-pretty">
            8-ball, 9-ball, snooker and practice. Play the computer, a friend on the same phone, or real people online.
            Free, with no ads and no purchases.
          </p>
        </section>

        <section className="bg-[#e4572e] text-[#1a0701]">
          <div className={cn(wrap, "grid items-center gap-x-16 gap-y-8 py-14 sm:py-20 md:grid-cols-2")}>
            <div>
              <h2 className={h2}>Rusty’s Claw</h2>
              <p className="mt-3 font-bold">Coming soon</p>
              {rustyCover && <RustyText className="mt-5" />}
            </div>
            {rustyCover ? (
              <Image
                src={RUSTY_COVER}
                alt="Rusty’s Claw on a phone"
                width={1920}
                height={1080}
                sizes="(min-width: 1200px) 530px, (min-width: 768px) 46vw, 94vw"
                className={shot}
              />
            ) : (
              <RustyText />
            )}
          </div>
        </section>

        <section id="join" className="bg-[#ffc21a]">
          <div className={cn(wrap, "grid items-start gap-x-18 gap-y-10 py-14 sm:py-24 lg:grid-cols-2")}>
            <div>
              <h2 className={cn(display, "text-[clamp(34px,4.8vw,62px)] leading-none text-balance")}>Join the tester list</h2>
              <ol className="mt-9 flex max-w-[460px] list-decimal flex-col gap-5 pl-6 text-[19px]">
                {steps.map(({ title, text }) => (
                  <li key={title} className="pl-2">
                    <strong>{title}</strong> {text}
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0 rounded-2xl bg-white p-5 sm:p-10">
              <TesterForm games={games.map((game) => ({ ...game, coverExists: imageExists(game.cover) }))} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#10131c] text-white">
        <div className={cn(wrap, "flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8")}>
          <span>Designed and built by Eron Begiqi</span>
          <div className="flex gap-7">
            <Link href="/" className={footLink}>
              Portfolio
            </Link>
            <a href="https://linkedin.com/in/eronbegiqi" className={footLink}>
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function RustyText({ className }: { className?: string }) {
  return (
    <p className={cn("max-w-[520px] text-xl text-pretty", className)}>
      Earn cash and stars, buy upgrades and open a new chest every day. It works fully offline, with no ads and no
      account.
    </p>
  );
}
