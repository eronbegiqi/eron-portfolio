import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { games } from "@/data/games";
import { imageExists } from "@/lib/image-exists";
import { cn } from "@/lib/utils";
import TesterForm from "./TesterForm";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const title = "Play what I’m building";
const description =
  "Games and apps by Eron Begiqi. Play three in your browser now, and join the list to test the Android ones early.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.eronworks.xyz"),
  title: `${title} | Eron Begiqi`,
  description,
  alternates: { canonical: "/games" },
  openGraph: { title, description, url: "/games", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const browserGames = [
  {
    title: "Mira and the Last Lantern",
    href: "/mira",
    image: "/games/mira-last-lantern.webp",
    alt: "Mira and a heron by a cottage at sunset",
    text: "A giant moth steals the lantern. Point and click your way through ten painted scenes to win it back.",
  },
  {
    title: "Mira and the House That Ate",
    href: "/mira/2",
    image: "/games/mira-house-that-ate.webp",
    alt: "Mira’s father outside a dark cottage in the rain",
    text: "The second story. The cottage wakes up hungry and swallows Mira’s father.",
  },
];
const EMBERLINE_URL = "https://claude.ai/artifact/PbEBkh9X3GSwZGuRTpHqgr";

const steps = [
  {
    title: "Leave your email.",
    text: "Use the Google account on your phone, because Google Play only opens a test for that address.",
  },
  { title: "Get your link.", text: "When a test opens, I email you the Google Play link to install it." },
  {
    title: "Play and tell me.",
    text: "Please stay in the test for at least 14 days. Bugs, boring parts, anything confusing: I want to hear it.",
  },
];

const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-10";
const display = "font-extrabold tracking-[-0.022em] [font-stretch:118%]";
const h2 = cn(display, "text-[clamp(34px,4.4vw,56px)] leading-none");
const h3 = cn(display, "mt-6 text-[clamp(25px,2.6vw,32px)] leading-tight");
const playButton =
  "inline-flex min-h-13 items-center gap-2.5 rounded-[10px] bg-[#ffc21a] px-6 text-[19px] font-bold text-[#10131c] transition-colors hover:bg-[#ffd050] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white";
const shot = "block h-auto w-full rounded-[14px]";
const footLink =
  "inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffc21a]";

export default function GamesPage() {
  return (
    <div className={cn(archivo.className, "bg-white text-lg leading-normal text-[#10131c]")}>
      <main>
        <section className="bg-[#0b3f9f] text-white">
          <div className={cn(wrap, "pb-10 pt-6 sm:pb-20")}>
            <Link
              href="/"
              className="inline-block py-2.5 font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#ffc21a]"
            >
              Eron Begiqi
            </Link>
            <div className="grid items-center gap-x-12 gap-y-9 pt-7 md:grid-cols-2 lg:pt-12">
              <div className="flex flex-col items-start gap-6">
                <h1 className={cn(display, "text-[clamp(40px,5.6vw,74px)] leading-[0.98] text-balance")}>{title}</h1>
                <p className="max-w-[460px] text-[21px] leading-[1.45] text-pretty">
                  Games and apps I’m making. Some run in your browser today. The Android ones need testers who’ll tell
                  me what’s wrong with them.
                </p>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                  <a
                    href="#join"
                    className="inline-flex min-h-14 items-center rounded-[10px] bg-[#ffc21a] px-7 text-[19px] font-bold text-[#10131c] transition-colors hover:bg-[#ffd050] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
                  >
                    Become a tester
                  </a>
                  <a href="#play" className={cn(footLink, "font-bold")}>
                    Play in your browser
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Image
                  src="/games/rustys-claw.webp"
                  alt="Rusty’s Claw title screen: a miner beside a gold mine"
                  width={1100}
                  height={495}
                  preload
                  sizes="(min-width: 1200px) 536px, (min-width: 768px) 46vw, 92vw"
                  className={cn(shot, "col-span-2")}
                />
                <Image
                  src="/games/chalkline-rack.webp"
                  alt="A full rack of pool balls on blue cloth, from Chalkline"
                  width={640}
                  height={525}
                  preload
                  sizes="(min-width: 1200px) 260px, (min-width: 768px) 23vw, 45vw"
                  className={shot}
                />
                <Image
                  src="/games/mira-last-lantern.webp"
                  alt="Mira and a heron by a cottage at sunset"
                  width={1600}
                  height={900}
                  preload
                  sizes="(min-width: 1200px) 480px, (min-width: 768px) 42vw, 80vw"
                  className={cn(shot, "aspect-[640/525] object-cover object-[28%_50%]")}
                />
              </div>
            </div>
          </div>
        </section>

        <section id="play" className="bg-[#17112a] text-[#fbf0d8]">
          <div className={cn(wrap, "py-14 sm:py-24")}>
            <h2 className={h2}>Play now, nothing to install</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
              {browserGames.map(({ title, href, image, alt, text }) => (
                <div key={href} className="flex flex-col items-start">
                  <Image
                    src={image}
                    alt={alt}
                    width={1600}
                    height={900}
                    sizes="(min-width: 1200px) 548px, (min-width: 768px) 46vw, 94vw"
                    className={shot}
                  />
                  <h3 className={h3}>{title}</h3>
                  <p className="mb-5 mt-2 max-w-[460px] text-pretty">{text}</p>
                  {/* A plain link, because this opens the game itself and not a page of this site. */}
                  <a href={href} className={playButton}>
                    <Play className="size-5 fill-current" aria-hidden="true" />
                    Play<span className="sr-only"> {title}</span>
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-14 grid items-center gap-x-6 gap-y-5 md:grid-cols-2">
              <Image
                src="/games/emberline.webp"
                alt="Emberline title screen: small flame-headed soldiers on a red desert road"
                width={1280}
                height={760}
                sizes="(min-width: 1200px) 548px, (min-width: 768px) 46vw, 94vw"
                className={shot}
              />
              <div className="flex flex-col items-start md:pl-6">
                <h3 className={cn(h3, "mt-0")}>Emberline</h3>
                <p className="mb-5 mt-2 max-w-[460px] text-pretty">
                  Two hearths, one road. Train flame-headed soldiers, build towers and carry your fire through five
                  ages. Best on a computer.
                </p>
                <a href={EMBERLINE_URL} className={playButton}>
                  <Play className="size-5 fill-current" aria-hidden="true" />
                  Play<span className="sr-only"> Emberline</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={cn(wrap, "py-14 sm:py-24")}>
          <div className="grid items-center gap-x-16 gap-y-6 md:grid-cols-2">
            <div className="flex items-center gap-5">
              <Image src="/games/chalkline-crest.webp" alt="" width={92} height={92} className="size-[clamp(72px,8vw,92px)]" />
              <div>
                <h2 className={h2}>Chalkline</h2>
                <p className="mt-2 font-semibold text-[#0b3f9f]">Android. Looking for testers now</p>
              </div>
            </div>
            <p className="text-xl text-pretty">
              3D pool and snooker built on real ball physics. 8-ball, 9-ball, snooker and practice, against the
              computer, a friend on the same phone, or real people online. No ads and no purchases.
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
        </section>

        <section className="bg-[#e4572e] text-[#1a0701]">
          <div className={cn(wrap, "py-14 sm:py-24")}>
            <div className="grid items-end gap-x-16 gap-y-5 md:grid-cols-2">
              <div>
                <h2 className={h2}>Rusty’s Claw</h2>
                <p className="mt-3 font-bold">Android. Test opens soon</p>
              </div>
              <p className="text-xl text-pretty">
                Swing the claw, tap at the right moment and haul up the gold before time runs out. Six mines, 60 levels
                and ten upgrades. It plays offline, with no ads.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-[1100fr_660fr]">
              <Image
                src="/games/rustys-claw.webp"
                alt="Rusty’s Claw title screen"
                width={1100}
                height={495}
                sizes="(min-width: 1200px) 690px, (min-width: 768px) 58vw, 94vw"
                className={shot}
              />
              <Image
                src="/games/rustys-claw-dig.webp"
                alt="Rusty’s Claw: aiming the claw at gold nuggets underground"
                width={727}
                height={545}
                sizes="(min-width: 1200px) 415px, (min-width: 768px) 35vw, 94vw"
                className={cn(shot, "md:h-full md:object-cover")}
              />
            </div>
          </div>
        </section>

        <div className="grid lg:grid-cols-2">
          <ComingSoon
            title="Waddlejet"
            text="One penguin, one very big hill. Slide, launch and glide, then spend your fish on a better ramp, wings and rockets. Seven worlds and 42 stages."
            image="/games/waddlejet.webp"
            alt="Waddlejet title screen: a penguin flying over snowy mountains"
            height={720}
            className="bg-[#1f6fc4] text-white"
          />
          <ComingSoon
            title="Paper Gulp"
            text="Eat smaller fish, dodge bigger ones, and grow until you fill the ocean. The whole sea looks cut from paper."
            image="/games/paper-gulp.webp"
            alt="Paper Gulp: a small orange fish swims from a big blue one in a paper-cut ocean"
            height={781}
            className="bg-[#0f5c66] text-white"
          />
        </div>

        <section className="overflow-hidden bg-[#dcefff]">
          <div className={cn(wrap, "grid items-center gap-x-12 gap-y-10 py-14 sm:py-24 md:grid-cols-[2fr_3fr]")}>
            <div>
              <h2 className={h2}>DailyMe</h2>
              <p className="mt-3 font-semibold text-[#0b3f9f]">Android app. Coming soon</p>
              <p className="mt-5 max-w-[460px] text-xl text-pretty">
                Not a game. Tap the foods you ate, and DailyMe rates the meal and gives you one tip to improve it. It
                also tracks water and shows your week at a glance.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {[
                ["today", "DailyMe: today’s level and meals"],
                ["meal", "DailyMe: adding foods to a lunch"],
                ["water", "DailyMe: the water goal reached"],
              ].map(([name, alt]) => (
                <Image
                  key={name}
                  src={`/games/dailyme-${name}.webp`}
                  alt={alt}
                  width={720}
                  height={1440}
                  sizes="(min-width: 1200px) 210px, (min-width: 768px) 18vw, 30vw"
                  className="block h-auto w-full rounded-[clamp(12px,2vw,24px)] border-[clamp(3px,0.5vw,6px)] border-[#10131c]"
                />
              ))}
            </div>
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

function ComingSoon({
  title,
  text,
  image,
  alt,
  height,
  className,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
  height: number;
  className: string;
}) {
  return (
    <section className={cn("px-5 py-14 sm:px-10 sm:py-20", className)}>
      <div className="mx-auto max-w-[560px]">
        <Image
          src={image}
          alt={alt}
          width={1600}
          height={height}
          sizes="(min-width: 640px) 560px, 94vw"
          className={cn(shot, "aspect-[20/9] object-cover")}
        />
        <h2 className={cn(display, "mt-8 text-[clamp(32px,3.6vw,46px)] leading-none")}>{title}</h2>
        <p className="mt-3 font-bold">Android. Coming soon</p>
        <p className="mt-4 text-pretty">{text}</p>
      </div>
    </section>
  );
}
