import type { Metadata } from "next";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { imageExists } from "@/lib/image-exists";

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
    src: "/work/motoshop/vin-lookup.webp",
    alt: "VIN lookup result with the bike, its owner and service history",
  },
  {
    title: "Inspect it",
    text: "39 checks in eight sections. A finding gets a status, a note, a photo and a price, then becomes a PDF report the customer can read.",
    src: "/work/motoshop/inspection.webp",
    alt: "Tyre checks for tread, age, pressure and damage",
  },
  {
    title: "Ask about it",
    text: "The assistant already knows the bike, mileage, reported problem, parts and earlier services. It suggests, the mechanic decides.",
    src: "/work/motoshop/assistant.webp",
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
    title: "DealerAssist",
    text: "A platform where car dealerships edit their own website. I worked on it as product designer.",
    stack: "Figma, design system, React",
    src: "/work/thumbs/dealerassist.webp",
    href: "https://www.dealerassist.com",
  },
  {
    title: "Summit Balkans",
    text: "A tour operator’s website with a booking system built into the admin. Design and code by me.",
    stack: "Next.js, Drizzle, Resend, Tailwind",
    src: "/work/thumbs/summit-balkans.webp",
    href: "https://www.summitbalkans.com",
  },
  {
    title: "SHED Zug",
    text: "A Swiss venue’s website in German and English, with events, memberships and an admin. Design and code by me.",
    stack: "Next.js, React, Resend, Tailwind",
    src: "/work/thumbs/shedzug.webp",
    href: "https://shedzug.ch",
  },
];

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-10";
const h2 = "text-[clamp(32px,3.4vw,46px)] font-semibold leading-[1.06] tracking-[-0.035em] text-balance";
const focus = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

function Phone({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    // The bezel is a share of the phone's own width, so it needs this outer box to measure against.
    <div className={className}>
      <div className="bg-[#08090a] p-[2.4%] [border-radius:11.5%/5.4%]">
        <Image src={src} alt={alt} width={780} height={1688} sizes={sizes} className="block h-auto w-full [border-radius:9.5%/4.4%]" />
      </div>
    </div>
  );
}

export default function AppliedAIPage() {
  const contacts = [
    { label: "eronbegiqi8@gmail.com", href: "mailto:eronbegiqi8@gmail.com" },
    { label: "GitHub", href: "https://github.com/eronbegiqi" },
    { label: "LinkedIn", href: "https://linkedin.com/in/eronbegiqi" },
    ...(imageExists(CV) ? [{ label: "Download CV", href: CV }] : []),
  ];

  return (
    <div className="bg-[#0f100e] text-[#f0efe8] selection:bg-[#ff5a43] selection:text-[#160502]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-md focus:bg-[#f0efe8] focus:px-4 focus:py-3 focus:text-[#0f100e]"
      >
        Skip to content
      </a>

      <header className={cn(wrap, "flex flex-wrap items-center gap-x-8 gap-y-3 py-6")}>
        <span className="mr-auto text-lg font-bold">Eron Begiqi</span>
        <nav aria-label="Page sections" className="order-3 flex w-full gap-8 text-[15px] sm:order-none sm:w-auto">
          {[
            ["Motoshop", "#motoshop"],
            ["AI", "#ai"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} className={cn("py-2.5 underline-offset-4 hover:underline", focus)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          href={CAL}
          className="rounded-full bg-[#ff5a43] px-5 py-3 text-[15px] font-semibold text-[#160502] transition-colors hover:bg-[#ff7a67] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5a43]"
        >
          Book a call
        </a>
      </header>

      <main id="main">
        <section className={cn(wrap, "flex flex-col gap-x-16 gap-y-7 pb-12 pt-10 lg:flex-row lg:items-end lg:pt-13")}>
          <h1 className="text-[clamp(40px,5.2vw,74px)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance lg:flex-[1.9]">
            Fullstack developer building AI into real workshop software.
          </h1>
          <div className="flex flex-col gap-4 text-[19px] leading-[1.55] text-[#c9c9c0] lg:flex-1">
            <p>
              I take a product from interface to database to deployment. This is Motoshop: a mechanic inspects the tyres on a
              phone while reception follows the same job on the web.
            </p>
            <p className="text-[#f0efe8]">Based in Prishtina. Available full-time now.</p>
          </div>
        </section>

        <section aria-label="Motoshop screens" className={cn(wrap, "pb-23")}>
          <div className="flex items-end overflow-hidden rounded-[14px] bg-[#e8402c] pl-[5.2%] pt-[5.2%]">
            <Image
              src="/work/motoshop/reception.webp"
              alt="Motoshop reception screen listing the jobs in the workshop with mechanic and status"
              width={1800}
              height={1125}
              preload
              sizes="(min-width: 1280px) 960px, 76vw"
              className="block h-auto w-0 min-w-0 flex-1 rounded-t-[10px]"
            />
            <Phone
              src="/work/motoshop/inspection.webp"
              alt="The same job on the mechanic’s phone: tyre checks with one urgent finding and one warning"
              sizes="(min-width: 1280px) 290px, (min-width: 480px) 24vw, 112px"
              className="-mb-[7%] -ml-[9%] mr-[4.4%] w-[max(24%,112px)] shrink-0"
            />
          </div>
          <p className="mt-3.5 text-[15px] text-[#a9aaa0]">Real product, demo data.</p>
        </section>

        <section className="bg-[#f0efe8] text-[#0f100e]">
          <div className={cn(wrap, "grid gap-x-18 gap-y-9 py-20 lg:grid-cols-[1fr_2fr]")}>
            <h2 className={h2}>What I bring, and where I did it</h2>
            <dl>
              {strengths.map(({ title, text }) => (
                <div key={title} className="grid gap-x-8 gap-y-1 border-t border-[#c9c8bd] py-4.5 text-lg sm:grid-cols-[190px_1fr]">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="leading-normal text-[#3b3d37]">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="motoshop" className={cn(wrap, "scroll-mt-4 pb-22 pt-23")}>
          <h2 className={cn(h2, "max-w-[17em]")}>Motoshop, from the bike at the door to the report for the customer</h2>
          <dl className="mt-11 grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {story.map(({ title, text }) => (
              <div key={title}>
                <dt className="mb-1.5 text-[17px] font-semibold text-[#ff8b78]">{title}</dt>
                <dd className="text-[17px] leading-[1.6] text-[#dddcd3]">{text}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {steps.map(({ title, text, src, alt }) => (
              <li key={title} className="flex flex-col gap-5.5">
                <div className="flex aspect-[8/11] items-start justify-center overflow-hidden rounded-[10px] bg-[#1d1f1b] px-6 pt-[10%]">
                  <Phone src={src} alt={alt} sizes="290px" className="w-full max-w-[290px]" />
                </div>
                <div>
                  <h3 className="mb-2.5 text-[25px] font-semibold leading-[1.15] tracking-[-0.02em]">{title}</h3>
                  <p className="text-[17px] leading-[1.6] text-[#c9c9c0]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[#2b2d27]">
          <div className={cn(wrap, "pb-23 pt-20")}>
            <h2 className={h2}>Decisions I can explain</h2>
            <ul className="mt-10 grid gap-9 md:grid-cols-2 lg:grid-cols-3">
              {decisions.map(({ title, text }) => (
                <li key={title} className="border-t border-[#3a3c35] pt-4.5">
                  <h3 className="mb-2 text-xl font-semibold leading-tight">{title}</h3>
                  <p className="text-[17px] leading-[1.6] text-[#c9c9c0]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ai" className="scroll-mt-4 bg-[#f0efe8] text-[#0f100e]">
          <div className={cn(wrap, "grid items-center gap-x-20 gap-y-12 py-22 lg:grid-cols-[1fr_1.35fr]")}>
            <div className="flex justify-center rounded-[14px] bg-[#f5ab17] px-10 py-11">
              <Phone
                src="/work/glanz/assistant.webp"
                alt="The Glanz & Co. assistant answering a question about brake dust with three products"
                sizes="310px"
                className="w-full max-w-[310px]"
              />
            </div>
            <div>
              <h2 className={h2}>AI that shows its sources and knows when to stop</h2>
              <p className="mb-7.5 mt-4.5 text-[19px] leading-[1.55] text-[#3b3d37]">
                Glanz &amp; Co. is a Swiss shop for car care products, in four languages. I built it on my own. Its assistant
                helps people choose, check orders and fill the cart.
              </p>
              <ul>
                {assistant.map(({ title, text }) => (
                  <li key={title} className="border-t border-[#c9c8bd] py-5">
                    <h3 className="mb-1.5 text-xl font-semibold leading-tight">{title}</h3>
                    <p className="text-[17px] leading-[1.6] text-[#3b3d37]">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={cn(wrap, "pb-23 pt-22")}>
          <h2 className={h2}>More work that is live</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {more.map(({ title, text, stack, src, href }) => (
              <li key={title} className="flex flex-col gap-3.5">
                <Image
                  src={src}
                  alt={`${title} screens`}
                  width={2400}
                  height={1500}
                  sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw"
                  className="block h-auto w-full rounded-md"
                />
                <h3 className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="text-[17px] leading-[1.55] text-[#c9c9c0]">{text}</p>
                <p className="font-mono text-sm leading-[1.6] text-[#ff8b78]">{stack}</p>
                <a href={href} className={cn("self-start py-1.5 font-semibold underline underline-offset-4 hover:text-[#ff8b78]", focus)}>
                  Visit {title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="bg-[#e8402c] text-[#160502]">
        <div className={cn(wrap, "grid gap-x-16 gap-y-7 py-19 lg:grid-cols-[1.6fr_1fr] lg:items-end")}>
          <div>
            <h2 className="text-[clamp(36px,4.2vw,58px)] font-semibold leading-[1.04] tracking-[-0.035em] text-balance">
              Building something for workshops? Let’s talk.
            </h2>
            <p className="mt-4.5 max-w-[32em] text-[19px] leading-normal">
              Most of this code is private. I am happy to walk you through it on a call.
            </p>
          </div>
          <ul className="flex flex-col gap-1.5 text-lg">
            {contacts.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={cn("inline-block py-2 underline underline-offset-4 hover:no-underline", focus)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
