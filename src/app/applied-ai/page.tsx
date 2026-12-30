import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image, { getImageProps } from "next/image";
import { EWorksLogo } from "@/components/EWorksLogo";
import { imageExists } from "@/lib/image-exists";
import { cn } from "@/lib/utils";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Eron Begiqi, fullstack developer for AI products",
  description:
    "Fullstack developer building AI into real workshop software. Motoshop, Glanz & Co. and other products, from interface to database to deployment.",
  robots: { index: false, follow: false },
};

const CV = "/Eron-Begiqi-CV.pdf";
const CAL = "https://cal.com/eronbegiqi/15min";

const story = [
  {
    title: "The problem",
    text: "Bookings, workshop jobs, parts and sales have to stay in step between reception and the mechanics.",
  },
  {
    title: "My part",
    text: "All of it, on my own: product, design, frontend, backend, AI and deployment.",
  },
  {
    title: "Technology",
    text: "Next.js, React, TypeScript, Postgres, Gemini, Docker and GitHub Actions.",
  },
  {
    title: "The outcome",
    text: "L-Moto and A-Motors use it today. It improved their booking system and their whole workflow.",
  },
];

const strengths = [
  { title: "Automotive", text: "Motoshop runs bookings, inspections, parts and sales for motorcycle dealerships." },
  { title: "AI in the product", text: "A workshop assistant on Gemini, and a shop assistant on Claude with tools and search over its own documents." },
  { title: "Mobile and web", text: "Mechanics work on a phone, reception on a desktop, both on the same live job." },
  { title: "Camera", text: "Barcode scanning in the browser for parts, and photos attached to inspection findings." },
  { title: "Backend", text: "Postgres, server actions, roles and several dealerships in one database, kept apart." },
  { title: "Deployment", text: "Docker on a Linux server, built and released by GitHub Actions." },
];

const steps = [
  {
    title: "Find the bike",
    text: "The mechanic enters a VIN or its last six characters and sees the bike, its owner and past visits. New CFMoto VINs are decoded to model and year.",
    src: "/work/motoshop/vin-search.webp",
    alt: "VIN lookup result with the bike and its owner",
  },
  {
    title: "Inspect it",
    text: "39 checks in eight sections. A finding gets a status, a note, a photo and a price, then becomes a PDF report the customer can read.",
    src: "/work/motoshop/tyre-checks.webp",
    alt: "Tyre checks for tread, age, pressure and damage",
  },
  {
    title: "Ask about it",
    text: "The assistant already knows the bike, mileage, reported problem, parts and earlier services. It suggests, the mechanic decides.",
    src: "/work/motoshop/job-assistant.webp",
    alt: "AI assistant on a job, with suggested questions",
  },
];

const decisions = [
  { title: "Customer details stay out of the prompt", text: "Prompts are built from bike and job facts only. Emails, phone numbers and VINs in free text are removed on the server first." },
  { title: "The work goes on without AI", text: "No key, no answer or a reached daily limit never blocks a job. A failed question goes back in the box, ready to send again." },
  { title: "A forgotten filter fails loudly", text: "Every record needs a dealership. A write that leaves it out is refused by the database, not saved to the wrong shop." },
  { title: "Photos survive a bad connection", text: "Images are compressed on the phone, queued and retried. The mechanic can keep working while they upload." },
  { title: "Every release can be undone", text: "Each build keeps its own image, so going back is one command. The database is backed up every night and before each migration." },
  { title: "The important rules have tests", text: "Tests start their own Postgres and cover jobs, roles, inspections, stock and what the AI is allowed to see." },
];

const assistant = [
  { title: "Facts come from the database", text: "The model has eight tools for products, orders, shipping and the cart. Prices and stock are looked up again before every quote." },
  { title: "It searches the shop’s own documents", text: "Product sheets, safety data and guides are stored as vectors in Postgres. Only text that changed is indexed again." },
  { title: "It hands over when unsure", text: "If the tools have no answer, the assistant says so and passes the conversation to a person." },
  { title: "People approve what AI writes", text: "Product texts and translations stay marked as an AI draft until someone has reviewed them." },
];

const more = [
  {
    title: "Chalkline",
    text: "A 3D pool game with live matches. The server replays each shot, so nobody can fake a result.",
    stack: "Three.js, Node, Redis, Android",
    src: "/work/thumbs/chalkline-match.webp",
    href: "/games",
    link: "See it with my other games",
  },
  {
    title: "Summit Balkans",
    text: "A tour operator’s website with a booking system built into the admin. Design and code by me.",
    stack: "Next.js, Drizzle, Resend, Tailwind",
    src: "/work/thumbs/summit-balkans.webp",
    href: "https://www.summitbalkans.com",
    link: "Visit Summit Balkans",
  },
  {
    title: "SHED Zug",
    text: "A Swiss venue’s website in German and English, with events, memberships and an admin. Design and code by me.",
    stack: "Next.js, React, Resend, Tailwind",
    src: "/work/thumbs/shedzug.webp",
    href: "https://shedzug.ch",
    link: "Visit SHED Zug",
  },
];

// Shared look of the role pages. Only the accent changes from page to page.
const wrap = "mx-auto w-full max-w-[1280px] px-[clamp(20px,3vw,40px)]";
const section = "py-[clamp(64px,6.7vw,96px)]";
const wide = "font-bold font-stretch-[116%]";
const h2 = cn(wide, "text-[clamp(30px,3.4vw,48px)] leading-[1.08] tracking-[-0.02em] text-balance");
const h3 = cn(wide, "text-2xl leading-[1.2] tracking-[-0.01em]");
const body = "text-lg leading-[1.55] text-pretty";
const button = "inline-flex min-h-12 items-center whitespace-nowrap rounded-lg border font-semibold transition-colors";
const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";

function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("w-full rounded-[40px] bg-[#08090a] p-2", className)}>
      <Image src={src} alt={alt} width={1170} height={2532} sizes="300px" className="block h-auto w-full rounded-[32px]" />
    </div>
  );
}

function Hero() {
  const alt = "Motoshop: the reception screen with the jobs in the workshop, and one job’s tyre checks on the mechanic’s phone";
  const { props: desktop } = getImageProps({
    src: "/work/motoshop/hero.webp",
    alt,
    width: 2400,
    height: 1350,
    sizes: "(min-width: 1280px) 1200px, 94vw",
  });
  const { props: phone } = getImageProps({
    src: "/work/motoshop/hero-tall.webp",
    alt,
    width: 1500,
    height: 1800,
    sizes: "90vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={desktop.srcSet} sizes={desktop.sizes} width={2400} height={1350} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is part of the props */}
      <img {...phone} className="block h-auto w-full rounded-lg" />
    </picture>
  );
}

export default function AppliedAIPage() {
  const contacts = [
    { label: "eronbegiqi8@gmail.com", href: "mailto:eronbegiqi8@gmail.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/eronbegiqi" },
    { label: "GitHub", href: "https://github.com/eronbegiqi" },
    ...(imageExists(CV) ? [{ label: "Download CV", href: CV }] : []),
  ];

  return (
    <div
      id="top"
      className={cn(archivo.className, "bg-[#111318] text-base text-white selection:bg-[#f5412f] selection:text-[#111318]")}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-[#111318]"
      >
        Skip to content
      </a>

      <header className={cn(wrap, "flex flex-wrap items-center gap-x-[clamp(12px,2.4vw,32px)] gap-y-2 py-6")}>
        <a href="#top" className={cn("mr-auto flex min-h-12 items-center", focus)}>
          <EWorksLogo className="block h-auto w-[clamp(136px,43vw,184px)]" sunClassName="fill-[#f5412f]" />
        </a>
        <nav aria-label="Main" className="flex gap-8 max-md:order-3 max-md:w-full">
          {[
            ["Motoshop", "#motoshop"],
            ["AI", "#ai"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} className={cn("py-3 underline-offset-4 hover:underline", focus)}>
              {label}
            </a>
          ))}
        </nav>
        <a href={CAL} className={cn(button, focus, "border-[#c4c7cf] px-4 hover:bg-white hover:text-[#111318]")}>
          Book a call
        </a>
      </header>

      <main id="main">
        <section className={cn(wrap, "flex flex-col gap-x-16 gap-y-8 pb-12 pt-[clamp(32px,4.4vw,64px)] lg:flex-row lg:items-end")}>
          <h1 className={cn(wide, "text-[clamp(36px,4.5vw,64px)] leading-[1.04] tracking-[-0.025em] text-balance lg:flex-[2.1]")}>
            Fullstack developer building AI into real workshop software.
          </h1>
          <div className={cn(body, "flex flex-col items-start gap-6 text-[#c4c7cf] lg:flex-1")}>
            <p>
              I’m Eron Begiqi. I take a product from interface to database to deployment. This is Motoshop: a mechanic
              inspects the tyres on a phone while reception follows the same job on the web.
            </p>
            <p className="text-white">Based in Prishtina. Available full-time now.</p>
            <a
              href="#motoshop"
              className={cn(button, focus, "border-[#f5412f] bg-[#f5412f] px-6 text-base text-[#111318] hover:border-[#ff6a5a] hover:bg-[#ff6a5a] focus-visible:outline-white")}
            >
              See how it works
            </a>
          </div>
        </section>

        <section aria-label="Motoshop screens" className={cn(wrap, "pb-[clamp(64px,6.7vw,96px)]")}>
          <Hero />
          <p className="mt-4 leading-normal text-[#c4c7cf]">Motoshop, real product with demo data</p>
        </section>

        <section className="bg-[#f1f2f4] text-[#111318]">
          <div className={cn(wrap, section, "grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]")}>
            <h2 className={h2}>What I bring, and where I did it</h2>
            <dl>
              {strengths.map(({ title, text }) => (
                <div key={title} className="grid gap-x-8 gap-y-2 border-t border-[#c5c9d1] py-6 md:grid-cols-[240px_1fr]">
                  <dt className={h3}>{title}</dt>
                  <dd className={cn(body, "text-[#474c57]")}>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="motoshop" className={cn(wrap, "pt-[clamp(64px,6.7vw,96px)]")}>
          <h2 className={cn(h2, "max-w-[20em]")}>Motoshop, from the bike at the door to the report for the customer</h2>
          <dl className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {story.map(({ title, text }) => (
              <div key={title} className="border-t border-[#3a3e48] pt-6">
                <dt className={cn(h3, "mb-2")}>{title}</dt>
                <dd className={cn(body, "text-[#c4c7cf]")}>{text}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {steps.map(({ title, text, src, alt }) => (
              <li key={title}>
                <div className="flex h-[480px] items-start justify-center overflow-hidden rounded-lg bg-[#1d2027] px-6 pt-10">
                  <Phone src={src} alt={alt} className="max-w-[288px]" />
                </div>
                <h3 className={cn(h3, "mb-3 mt-5")}>{title}</h3>
                <p className={cn(body, "text-[#c4c7cf]")}>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={cn(wrap, section)}>
          <h2 className={h2}>Decisions I can explain</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {decisions.map(({ title, text }) => (
              <li key={title} className="border-t border-[#3a3e48] pt-6">
                <h3 className={cn(h3, "mb-3")}>{title}</h3>
                <p className={cn(body, "text-[#c4c7cf]")}>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ai" className="bg-[#f1f2f4] text-[#111318]">
          <div className={cn(wrap, section, "grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.5fr]")}>
            <div className="flex justify-center rounded-lg bg-[#ffb020] px-6 py-12">
              <Phone
                src="/work/glanz/assistant.webp"
                alt="The Glanz & Co. assistant answering a question about brake dust with three products"
                className="max-w-[312px]"
              />
            </div>
            <div>
              <h2 className={h2}>AI that shows its sources and knows when to stop</h2>
              <p className={cn(body, "mb-8 mt-6 text-[#474c57]")}>
                Glanz &amp; Co. is a Swiss shop for car care products, in four languages. I built it on my own. Its assistant
                helps people choose, check orders and fill the cart.
              </p>
              <ul>
                {assistant.map(({ title, text }) => (
                  <li key={title} className="border-t border-[#c5c9d1] py-6">
                    <h3 className={cn(h3, "mb-2")}>{title}</h3>
                    <p className={cn(body, "text-[#474c57]")}>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(wrap, section)}>
          <h2 className={h2}>More products I built end to end</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {more.map(({ title, text, stack, src, href, link }) => (
              <li key={title} className="flex flex-col">
                <Image
                  src={src}
                  alt={`${title} screens`}
                  width={2400}
                  height={1500}
                  sizes="(min-width: 1280px) 380px, (min-width: 768px) 31vw, 94vw"
                  className="block h-auto w-full rounded-lg"
                />
                <h3 className={cn(h3, "mb-3 mt-5")}>{title}</h3>
                <p className={cn(body, "text-[#c4c7cf]")}>{text}</p>
                <p className="mt-3 leading-normal text-[#c4c7cf]">{stack}</p>
                <a
                  href={href}
                  className={cn("mt-1 self-start py-3 font-semibold text-[#ff8b78] underline underline-offset-4 hover:text-[#ffc2b7]", focus)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="bg-[#f5412f] text-[#111318]">
        <div className={cn(wrap, "pb-8 pt-[clamp(64px,6.7vw,96px)]")}>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.9fr_1fr]">
            <div>
              <h2 className={h2}>Building something for workshops? Let’s talk.</h2>
              <p className={cn(body, "mt-4 max-w-[32em]")}>
                Most of this code is private. I am happy to walk you through it on a call.
              </p>
            </div>
            <ul className="-mt-2 text-lg">
              {contacts.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={cn("inline-block py-2.5 underline underline-offset-4 hover:no-underline", focus)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#111318] pt-6">
            <EWorksLogo className="block h-auto w-52" />
            <p>Eron Begiqi, Prishtina</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
