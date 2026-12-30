import Image, { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

// Shared look of the role pages. Only the colours change from page to page.
export const wrap = "mx-auto w-full max-w-[1280px] px-[clamp(20px,3vw,40px)]";
export const section = "py-[clamp(88px,11vw,168px)]";
export const wide = "font-bold font-stretch-[116%]";
export const h2 = cn(wide, "text-[clamp(30px,3.4vw,48px)] leading-[1.08] tracking-[-0.02em] text-balance");
export const h3 = cn(wide, "text-2xl leading-[1.2] tracking-[-0.01em]");
export const body = "text-lg leading-[1.55] text-pretty";
export const button = "inline-flex min-h-12 items-center whitespace-nowrap rounded-lg border font-semibold active:scale-[0.97]";
export const focus = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current";

export function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("lift w-full rounded-[40px] bg-[#08090a] p-2", className)}>
      <Image src={src} alt={alt} width={1170} height={2532} sizes="300px" className="block h-auto w-full rounded-[32px]" />
    </div>
  );
}

/** Wide picture from 640px up, tall one on phones, where the wide one would be too small to read. */
export function HeroPicture({ wide, tall, alt }: { wide: string; tall: string; alt: string }) {
  const { props: desktop } = getImageProps({
    src: wide,
    alt,
    width: 2400,
    height: 1350,
    sizes: "(min-width: 1280px) 1200px, 94vw",
  });
  const { props: phone } = getImageProps({
    src: tall,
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
