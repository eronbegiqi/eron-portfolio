import type { Metadata } from "next";
import Image from "next/image";
import { RolePage } from "@/components/role/RolePage";
import { HeroPicture, body, button, focus, h2, h3, section, wide, wrap } from "@/components/role/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Eron Begiqi, design engineer",
  description:
    "Design engineer working in React, Next.js and TypeScript. Redline, Motoshop, Glanz & Co., Chalkline and SHED Zug.",
  robots: { index: false, follow: false },
};

const REPO = "https://github.com/eronbegiqi/redline";

const redline = [
  {
    title: "Kept apart from the page",
    text: "The panel has its own frame, so page styles cannot break it.",
  },
  {
    title: "Points at the source",
    text: "In development builds it names the component, file and line.",
  },
  {
    title: "Asks for little",
    text: "It touches a tab only after you click its icon.",
  },
];

const work = [
  {
    title: "Motoshop",
    text: "Several dealerships on one system. The database refuses any record that does not say whose it is.",
    stack: "Next.js, Postgres, Docker, GitHub Actions",
    src: "/work/thumbs/motoshop-app.webp",
    href: "https://motoshop-ks.com",
    link: "Visit Motoshop",
  },
  {
    title: "Glanz & Co.",
    text: "A Swiss shop in four languages. Every outside service has a stand-in, so it all runs without a single API key.",
    stack: "Next.js, Prisma, Postgres with pgvector, Stripe, Playwright",
    src: "/work/thumbs/glanz.webp",
  },
  {
    title: "Chalkline",
    text: "A 3D pool game with live matches. The server replays every shot, so nobody can fake a result.",
    stack: "JavaScript, Three.js, Redis, Blender, Android",
    src: "/work/thumbs/chalkline-match.webp",
    href: "/games",
    link: "See it with my other games",
  },
  {
    title: "SHED Zug",
    text: "A venue’s website with animated page changes. Without JavaScript, the content is simply there.",
    stack: "Next.js, React, Tailwind, Resend",
    src: "/work/thumbs/shedzug.webp",
    href: "https://shedzug.ch",
    link: "Visit SHED Zug",
  },
];

const stack = [
  { title: "Interface", text: "React, Next.js, TypeScript, Tailwind, Framer Motion, Three.js" },
  { title: "Data and services", text: "Postgres, Drizzle, Prisma, Redis, Stripe, Resend" },
  { title: "Delivery", text: "Vercel, Docker, GitHub Actions, Playwright, Vitest, Claude and Figma MCP" },
];

export default function DesignEngineerPage() {
  return (
    <RolePage
      theme={{
        page: "bg-[#111318] text-white selection:bg-[#1fc98b] selection:text-[#111318]",
        skip: "focus:bg-white focus:text-[#111318]",
        sun: "fill-[#1fc98b]",
        call: "border-[#c4c7cf] hover:bg-white hover:text-[#111318]",
        footer: "bg-[#1fc98b] text-[#111318]",
      }}
      nav={[
        { label: "Work", href: "#work" },
        { label: "Stack", href: "#stack" },
        { label: "Contact", href: "#contact" },
      ]}
      contact={{ title: "Need someone who covers design and frontend?" }}
    >
      <section className={cn(wrap, "flex flex-col gap-x-16 gap-y-8 pb-12 pt-[clamp(32px,4.4vw,64px)] lg:flex-row lg:items-end")}>
        <h1 className={cn(wide, "text-[clamp(36px,4.5vw,64px)] leading-[1.04] tracking-[-0.025em] text-balance lg:flex-[2.1]")}>
          I design interfaces and write the code that ships them.
        </h1>
        <div className={cn(body, "flex flex-col items-start gap-6 text-[#c4c7cf] lg:flex-1")}>
          <p>
            I’m Eron Begiqi. This is Redline, a Chrome extension I built: edit any page visually and it writes the change
            request for your coding assistant.
          </p>
          <a
            href={REPO}
            className={cn(button, focus, "border-[#1fc98b] bg-[#1fc98b] px-6 text-base text-[#111318] hover:border-[#4fdba4] hover:bg-[#4fdba4] focus-visible:outline-white")}
          >
            Redline on GitHub
          </a>
        </div>
      </section>

      <section aria-label="Redline" className={wrap}>
        <HeroPicture
          wide="/work/redline/hero.webp"
          tall="/work/redline/hero-tall.webp"
          alt="Redline: its editing panel open on a sample web page, with a button selected"
        />
        <dl className="mt-[clamp(48px,5.6vw,80px)] grid gap-x-8 gap-y-12 md:grid-cols-3">
          {redline.map(({ title, text }) => (
            <div key={title}>
              <dt className={cn(h3, "mb-2")}>{title}</dt>
              <dd className={cn(body, "text-[#c4c7cf]")}>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className={cn(wrap, section)}>
        <h2 className={h2}>Things I built, and the hard part of each</h2>
        <ul className="mt-[clamp(48px,5.6vw,80px)] grid gap-[clamp(72px,9vw,136px)]">
          {work.map(({ title, text, stack, src, href, link }) => (
            <li key={title} className="grid items-center gap-x-[clamp(32px,5vw,72px)] gap-y-6 lg:grid-cols-[1.6fr_1fr]">
              <Image
                src={src}
                alt={`${title} screens`}
                width={2400}
                height={1500}
                sizes="(min-width: 1280px) 710px, (min-width: 1024px) 57vw, 94vw"
                className="lift block h-auto w-full rounded-lg"
              />
              <div>
                <h3 className={cn(h3, "mb-3")}>{title}</h3>
                <p className={cn(body, "text-[#c4c7cf]")}>{text}</p>
                <p className="mt-3 leading-normal text-[#c4c7cf]">{stack}</p>
                {href && (
                  <a
                    href={href}
                    className={cn("mt-1 inline-block py-3 font-semibold text-[#4fdba4] underline underline-offset-4 hover:text-[#a5efd0]", focus)}
                  >
                    {link}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="stack" className="bg-[#f1f2f4] text-[#111318]">
        <div className={cn(wrap, section, "grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]")}>
          <h2 className={h2}>What I work with</h2>
          <dl>
            {stack.map(({ title, text }) => (
              <div key={title} className="grid gap-x-8 gap-y-2 border-t border-[#c5c9d1] py-6 md:grid-cols-[240px_1fr]">
                <dt className={h3}>{title}</dt>
                <dd className={cn(body, "text-[#474c57]")}>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </RolePage>
  );
}
