import type { Metadata } from "next";
import Image from "next/image";
import { RolePage } from "@/components/role/RolePage";
import { HeroPicture, Phone, body, button, focus, h2, h3, section, wide, wrap } from "@/components/role/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Eron Begiqi, product designer for B2B software",
  description:
    "Product designer with 7+ years of experience in complex B2B software. DealerAssist, DealerChat, Motoshop and Attributy.",
  robots: { index: false, follow: false },
};

const story = [
  {
    title: "The problem",
    text: "Bookings, workshop jobs and parts have to stay in step between customers, reception and mechanics.",
  },
  { title: "My part", text: "All of it, on my own: product, design and code." },
  {
    title: "The outcome",
    text: "L-Moto and A-Motors use it today. It improved their booking system and their whole workflow.",
  },
];

const steps = [
  {
    title: "The customer books",
    text: "Service, day, drop-off time, details. One question at a time, and each finished step folds into a single line.",
    src: "/work/motoshop/booking.webp",
    alt: "Online booking with the service chosen and the day and drop-off time open",
  },
  {
    title: "The mechanic inspects",
    text: "Every check is one tap: fine, needs attention or urgent. The summary takes the colour of the worst result.",
    src: "/work/motoshop/tyre-checks.webp",
    alt: "Tyre checks for tread, age, pressure and damage",
  },
  {
    title: "The customer follows",
    text: "A private link shows where the bike is, from request to pickup. No account and no need to call.",
    src: "/work/motoshop/tracking.webp",
    alt: "Tracking page showing that the bike is being worked on",
  },
];

const more = [
  {
    title: "DealerAssist",
    text: "A site editor and lead dashboard that dealership staff can use on day one, without filing a ticket for every change.",
    role: "Product designer. Platform structure, design system, editor UI, onboarding.",
    src: "/work/thumbs/dealerassist.webp",
    href: "https://www.dealerassist.com",
  },
  {
    title: "Attributy",
    text: "A complete redesign of the product, with a new design system underneath it.",
    role: "Product designer. Redesign, design system.",
    src: "/work/thumbs/attributy.webp",
    href: "https://attributy.com",
  },
];

const process = [
  {
    title: "Workflows first",
    text: "I map who does what and when before I draw screens. Most B2B problems are hand-off problems.",
  },
  {
    title: "One system, many products",
    text: "Tokens and components that keep DealerAssist, Templates and DealerChat consistent as each one grows.",
  },
  {
    title: "Prototypes in real code",
    text: "I pull live tokens from Figma and prototype in React with Claude, so engineers get something that already works.",
  },
];

const link = cn(
  "inline-block py-3 font-semibold text-[#3a3ff2] underline underline-offset-4 hover:text-[#1c1fa8]",
  focus,
);

export default function ProductDesignerPage() {
  return (
    <RolePage
      theme={{
        page: "bg-white text-[#111318] selection:bg-[#3a3ff2] selection:text-white",
        skip: "focus:bg-[#111318] focus:text-white",
        sun: "fill-[#3a3ff2]",
        call: "border-[#474c57] hover:bg-[#111318] hover:text-white",
        footer: "bg-[#3a3ff2] text-white",
      }}
      nav={[
        { label: "Work", href: "#work" },
        { label: "Process", href: "#process" },
        { label: "Contact", href: "#contact" },
      ]}
      contact={{ title: "Hiring a product designer? Let’s talk." }}
    >
      <section className={cn(wrap, "flex flex-col gap-x-16 gap-y-8 pb-12 pt-[clamp(32px,4.4vw,64px)] lg:flex-row lg:items-end")}>
        <h1 className={cn(wide, "text-[clamp(36px,4.5vw,64px)] leading-[1.04] tracking-[-0.025em] text-balance lg:flex-[2.1]")}>
          I design the complicated parts of B2B software.
        </h1>
        <div className={cn(body, "flex flex-col items-start gap-6 text-[#474c57] lg:flex-1")}>
          <p>
            I’m Eron Begiqi, a product designer with 7+ years of experience. Right now I work on DealerAssist, a platform
            for US car dealerships.
          </p>
          <a
            href="#work"
            className={cn(button, focus, "border-[#3a3ff2] bg-[#3a3ff2] px-6 text-base text-white hover:border-[#1c1fa8] hover:bg-[#1c1fa8] focus-visible:outline-[#111318]")}
          >
            See the work
          </a>
        </div>
      </section>

      <section aria-labelledby="dealerchat" className={wrap}>
        <HeroPicture
          wide="/work/dealerchat/hero.webp"
          tall="/work/dealerchat/hero-tall.webp"
          alt="DealerChat: the message inbox on a desktop, and the same conversation on a phone"
        />
        <div className="mt-6 grid gap-x-12 gap-y-3 lg:grid-cols-[auto_1fr_auto]">
          <h2 id="dealerchat" className={h3}>
            DealerChat
          </h2>
          <p className={cn(body, "max-w-[44em] text-[#474c57]")}>
            Dealers wanted live chat only during business hours, and every change needed an engineer. I moved availability
            into a settings panel staff run themselves, with different hours for each location.
          </p>
          <a href="https://www.dealerassist.com/features/dealer-chat" className={cn(link, "justify-self-start lg:-mt-2.5")}>
            Visit DealerChat
          </a>
        </div>
      </section>

      <section id="work" className={cn(wrap, section)}>
        <h2 className={cn(h2, "max-w-[20em]")}>Motoshop, one job that everyone can follow</h2>
        <dl className="mt-12 grid gap-8 md:grid-cols-3">
          {story.map(({ title, text }) => (
            <div key={title} className="border-t border-[#cfd3da] pt-6">
              <dt className={cn(h3, "mb-2")}>{title}</dt>
              <dd className={cn(body, "text-[#474c57]")}>{text}</dd>
            </div>
          ))}
        </dl>
        <Image
          src="/work/thumbs/motoshop-app.webp"
          alt="Motoshop: a full checkup at reception with its progress, and the same job on the mechanic’s phone"
          width={2400}
          height={1500}
          sizes="(min-width: 1280px) 1200px, 94vw"
          className="rise mt-16 block h-auto w-full rounded-lg"
        />
        <p className="mt-4 leading-normal text-[#474c57]">
          The same job at reception and on the mechanic’s phone. Real product, demo data.
        </p>
        <ul className="mt-16 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {steps.map(({ title, text, src, alt }) => (
            <li key={title}>
              <div className="flex h-[520px] items-start justify-center overflow-hidden rounded-lg bg-[#f1f2f4] px-6 pt-10">
                <Phone src={src} alt={alt} className="max-w-[288px]" />
              </div>
              <h3 className={cn(h3, "mb-3 mt-5")}>{title}</h3>
              <p className={cn(body, "text-[#474c57]")}>{text}</p>
            </li>
          ))}
        </ul>
        <a href="https://motoshop-ks.com" className={cn(link, "mt-6")}>
          Visit Motoshop
        </a>
      </section>

      <section className={cn(wrap, "pb-[clamp(88px,11vw,168px)]")}>
        <h2 className={h2}>More product work</h2>
        <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {more.map(({ title, text, role, src, href }) => (
            <li key={title}>
              <Image
                src={src}
                alt={`${title} screens`}
                width={2400}
                height={1500}
                sizes="(min-width: 1280px) 584px, (min-width: 768px) 46vw, 94vw"
                className="lift block h-auto w-full rounded-lg"
              />
              <h3 className={cn(h3, "mb-3 mt-5")}>{title}</h3>
              <p className={cn(body, "text-[#474c57]")}>{text}</p>
              <p className="mt-3 leading-normal text-[#474c57]">{role}</p>
              <a href={href} className={cn(link, "mt-1")}>
                Visit {title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="bg-[#111318] text-white">
        <div className={cn(wrap, section, "grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]")}>
          <h2 className={h2}>How I work</h2>
          <dl>
            {process.map(({ title, text }) => (
              <div key={title} className="grid gap-x-8 gap-y-2 border-t border-[#3a3e48] py-6 md:grid-cols-[240px_1fr]">
                <dt className={h3}>{title}</dt>
                <dd className={cn(body, "text-[#c4c7cf]")}>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </RolePage>
  );
}
