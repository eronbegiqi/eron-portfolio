import type { Metadata } from "next";
import Image from "next/image";
import { RolePage } from "@/components/role/RolePage";
import { HeroPicture, Phone, body, button, focus, h2, h3, section, wide, wrap } from "@/components/role/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Eron Begiqi, fullstack developer for AI products",
  description:
    "Fullstack developer building AI into real workshop software. Motoshop, Glanz & Co. and other products, from interface to database to deployment.",
  robots: { index: false, follow: false },
};

const strengths = [
  { title: "Automotive", text: "Software for motorcycle dealerships." },
  { title: "Applied AI", text: "Assistants on Gemini and Claude, with tools and search." },
  { title: "Mobile and web", text: "Phone in the workshop, desktop at reception." },
  { title: "Camera", text: "Barcode scanning and inspection photos." },
  { title: "Backend", text: "Postgres, roles, several dealerships kept apart." },
  { title: "Deployment", text: "Docker on Linux, released by GitHub Actions." },
];

const steps = [
  {
    title: "Find the bike",
    text: "A VIN brings up the bike, its owner and past visits.",
    src: "/work/motoshop/vin-search.webp",
    alt: "VIN lookup result with the bike and its owner",
  },
  {
    title: "Inspect it",
    text: "39 checks, with notes and photos, become a report.",
    src: "/work/motoshop/tyre-checks.webp",
    alt: "Tyre checks for tread, age, pressure and damage",
  },
  {
    title: "Ask about it",
    text: "The assistant knows the job. The mechanic decides.",
    src: "/work/motoshop/job-assistant.webp",
    alt: "AI assistant on a job, with suggested questions",
  },
];

const decisions = [
  { title: "Private stays private", text: "Emails, phone numbers and VINs are removed before anything reaches the model." },
  { title: "Work goes on without AI", text: "No key or no answer never blocks a job." },
  { title: "Mistakes fail loudly", text: "The database refuses a record without a dealership." },
];

const assistant = [
  { title: "Real prices", text: "Price and stock are looked up before every quote." },
  { title: "Its own sources", text: "It searches the shop’s product sheets and guides." },
  { title: "Knows when to stop", text: "If it is unsure, a person takes over." },
];

const more = [
  {
    title: "Chalkline",
    text: "A 3D pool game with live matches.",
    src: "/work/thumbs/chalkline-match.webp",
    href: "/games",
    link: "See my games",
  },
  {
    title: "Summit Balkans",
    text: "Tours, with a booking system.",
    src: "/work/thumbs/summit-balkans.webp",
    href: "https://www.summitbalkans.com",
    link: "Visit Summit Balkans",
  },
  {
    title: "SHED Zug",
    text: "A Swiss venue, in two languages.",
    src: "/work/thumbs/shedzug.webp",
    href: "https://shedzug.ch",
    link: "Visit SHED Zug",
  },
];

export default function AppliedAIPage() {
  return (
    <RolePage
      theme={{
        page: "bg-[#111318] text-white selection:bg-[#f5412f] selection:text-[#111318]",
        skip: "focus:bg-white focus:text-[#111318]",
        sun: "fill-[#f5412f]",
        call: "border-[#c4c7cf] hover:bg-white hover:text-[#111318]",
        footer: "bg-[#f5412f] text-[#111318]",
      }}
      nav={[
        { label: "Motoshop", href: "#motoshop" },
        { label: "AI", href: "#ai" },
        { label: "Contact", href: "#contact" },
      ]}
      contact={{
        title: "Building something for workshops? Let’s talk.",
        text: "I can walk you through the code on a call.",
      }}
    >
      <section className={cn(wrap, "pb-[clamp(56px,6vw,88px)] pt-[clamp(56px,8vw,120px)]")}>
        <h1 className={cn(wide, "max-w-[13em] text-[clamp(38px,5.6vw,80px)] leading-[1.02] tracking-[-0.03em] text-balance")}>
          I build AI into real workshop software.
        </h1>
        <div className={cn(body, "mt-[clamp(32px,3.4vw,48px)] flex flex-wrap items-center gap-x-12 gap-y-8 text-[#c4c7cf]")}>
          <p>
            Eron Begiqi, fullstack developer in Prishtina.
            <br />
            <span className="text-white">Available full-time now.</span>
          </p>
          <a
            href="#motoshop"
            className={cn(button, focus, "border-[#f5412f] bg-[#f5412f] px-6 text-base text-[#111318] hover:border-[#ff6a5a] hover:bg-[#ff6a5a] focus-visible:outline-white")}
          >
            See how it works
          </a>
        </div>
      </section>

      <section aria-label="Motoshop screens" className={wrap}>
        <HeroPicture
          wide="/work/motoshop/hero.webp"
          tall="/work/motoshop/hero-tall.webp"
          alt="Motoshop: the reception screen with the jobs in the workshop, and one job’s tyre checks on the mechanic’s phone"
        />
        <p className="mt-4 leading-normal text-[#c4c7cf]">Motoshop, real product with demo data</p>
      </section>

      <section id="motoshop" className={cn(wrap, section)}>
        <h2 className={cn(h2, "max-w-[16em]")}>Motoshop runs the whole workshop</h2>
        <p className={cn(body, "mt-6 max-w-[34em] text-[#c4c7cf]")}>
          L-Moto and A-Motors use it for bookings, jobs, parts and sales. I designed and built all of it on my own.
        </p>
        <ul className="mt-[clamp(56px,6.7vw,96px)] grid gap-x-8 gap-y-16 md:grid-cols-3">
          {steps.map(({ title, text, src, alt }) => (
            <li key={title}>
              <div className="flex h-[520px] items-start justify-center overflow-hidden rounded-lg bg-[#1d2027] px-6 pt-14">
                <Phone src={src} alt={alt} className="max-w-[288px]" />
              </div>
              <h3 className={cn(h3, "mb-2 mt-6")}>{title}</h3>
              <p className={cn(body, "max-w-[20em] text-[#c4c7cf]")}>{text}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-[clamp(88px,11vw,168px)] grid gap-x-8 gap-y-12 md:grid-cols-3">
          {decisions.map(({ title, text }) => (
            <li key={title}>
              <h3 className={cn(h3, "mb-2")}>{title}</h3>
              <p className={cn(body, "max-w-[20em] text-[#c4c7cf]")}>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="ai" className="bg-[#f1f2f4] text-[#111318]">
        <div className={cn(wrap, section, "grid items-center gap-x-[clamp(48px,8vw,120px)] gap-y-16 lg:grid-cols-2")}>
          <div className="rise flex justify-center rounded-lg bg-[#ffb020] px-6 py-[clamp(48px,6vw,88px)]">
            <Phone
              src="/work/glanz/assistant.webp"
              alt="The Glanz & Co. assistant answering a question about brake dust with three products"
              className="max-w-[312px]"
            />
          </div>
          <div>
            <h2 className={h2}>An assistant that sells honestly</h2>
            <p className={cn(body, "mt-6 text-[#474c57]")}>For Glanz &amp; Co., a Swiss shop for car care I built on my own.</p>
            <ul className="mt-12 grid gap-10">
              {assistant.map(({ title, text }) => (
                <li key={title}>
                  <h3 className={cn(h3, "mb-2")}>{title}</h3>
                  <p className={cn(body, "text-[#474c57]")}>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={cn(wrap, section)}>
        <h2 className={h2}>What I bring</h2>
        <dl className="mt-[clamp(48px,5.6vw,80px)] grid gap-x-8 gap-y-[clamp(40px,4.4vw,64px)] sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map(({ title, text }) => (
            <div key={title}>
              <dt className={cn(h3, "mb-2")}>{title}</dt>
              <dd className={cn(body, "max-w-[20em] text-[#c4c7cf]")}>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={cn(wrap, "pb-[clamp(88px,11vw,168px)]")}>
        <h2 className={h2}>Also built end to end</h2>
        <ul className="mt-[clamp(48px,5.6vw,80px)] grid gap-x-8 gap-y-16 md:grid-cols-3">
          {more.map(({ title, text, src, href, link }) => (
            <li key={title}>
              <Image
                src={src}
                alt={`${title} screens`}
                width={2400}
                height={1500}
                sizes="(min-width: 1280px) 380px, (min-width: 768px) 31vw, 94vw"
                className="lift block h-auto w-full rounded-lg"
              />
              <h3 className={cn(h3, "mb-2 mt-6")}>{title}</h3>
              <p className={cn(body, "text-[#c4c7cf]")}>{text}</p>
              <a
                href={href}
                className={cn("mt-1 inline-block py-3 font-semibold text-[#ff8b78] underline underline-offset-4 hover:text-[#ffc2b7]", focus)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </RolePage>
  );
}
