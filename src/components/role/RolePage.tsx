import { Archivo } from "next/font/google";
import { Logo } from "@/components/Logo";
import { imageExists } from "@/lib/image-exists";
import { cn } from "@/lib/utils";
import "./motion.css";
import { body, button, focus, h2, wrap } from "./ui";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const CV = "/Eron-Begiqi-CV.pdf";
const CAL = "https://cal.com/eronbegiqi/15min";

type Theme = {
  /** Page background, text and text selection. */
  page: string;
  /** "Skip to content" while focused. */
  skip: string;
  /** Sun in the header logo. */
  sun: string;
  /** "Book a call" in the header. */
  call: string;
  /** Contact section. Lines and links in it take the text colour. */
  footer: string;
};

type Props = {
  theme: Theme;
  nav: { label: string; href: string }[];
  contact: { title: string; text?: string };
  children: React.ReactNode;
};

/** Header, footer and font shared by every role page. */
export function RolePage({ theme, nav, contact, children }: Props) {
  const contacts = [
    { label: "eronbegiqi8@gmail.com", href: "mailto:eronbegiqi8@gmail.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/eronbegiqi" },
    { label: "GitHub", href: "https://github.com/eronbegiqi" },
    ...(imageExists(CV) ? [{ label: "Download CV", href: CV }] : []),
  ];

  return (
    <div id="top" className={cn(archivo.className, "role-page text-base", theme.page)}>
      <a
        href="#main"
        className={cn(
          "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:px-4 focus:py-3",
          theme.skip,
        )}
      >
        Skip to content
      </a>

      <header className={cn(wrap, "flex flex-wrap items-center gap-x-[clamp(12px,2.4vw,32px)] gap-y-2 py-6")}>
        <a href="#top" className={cn("mr-auto flex min-h-12 items-center", focus)}>
          <Logo className="block h-auto w-[clamp(136px,43vw,184px)]" sunClassName={theme.sun} />
        </a>
        <nav aria-label="Main" className="flex gap-8 max-md:order-3 max-md:w-full">
          {nav.map(({ label, href }) => (
            <a key={href} href={href} className={cn("py-3", focus)}>
              {label}
            </a>
          ))}
        </nav>
        <a href={CAL} className={cn(button, focus, "px-4", theme.call)}>
          Book a call
        </a>
      </header>

      <main id="main">{children}</main>

      <footer id="contact" className={theme.footer}>
        <div className={cn(wrap, "pb-8 pt-[clamp(88px,11vw,168px)]")}>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.9fr_1fr]">
            <div>
              <h2 className={h2}>{contact.title}</h2>
              {contact.text && <p className={cn(body, "mt-4 max-w-[32em]")}>{contact.text}</p>}
            </div>
            <ul className="-mt-2 text-lg">
              {contacts.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={cn("inline-block py-2.5 underline underline-offset-4", focus)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-[clamp(64px,8vw,120px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-current pt-6">
            <Logo className="block h-auto w-52" />
            <p>Eron Begiqi, Prishtina</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
