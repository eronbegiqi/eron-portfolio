"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import type { Game } from "@/data/games";
import { cn } from "@/lib/utils";

type FormState = "idle" | "sending" | "sent";

const field =
  "h-13 w-full rounded-lg border-[1.5px] border-[#767b89] bg-white px-4 text-lg text-[#10131c] placeholder:text-[#5d6270] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0b3f9f]";
const legend = "mb-2 text-lg font-semibold";

export default function TesterForm({ games }: { games: (Game & { coverExists: boolean })[] }) {
  const [state, setState] = useState<FormState>("idle");
  const [picked, setPicked] = useState<string[]>([]);
  const [phone, setPhone] = useState("android");
  const [gameError, setGameError] = useState(false);
  const [error, setError] = useState("");

  const toggle = (slug: string) => {
    setGameError(false);
    setPicked((now) => (now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug]));
  };

  // Runs before the browser checks the required fields below, because the games come first in the form.
  const checkGames = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (picked.length) return;
    e.preventDefault();
    setGameError(true);
    e.currentTarget.form?.querySelector<HTMLInputElement>('input[name="games"]')?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    setError("");
    const data = new FormData(form);
    try {
      const res = await fetch("/api/testers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          website: data.get("website"),
          phone,
          games: picked,
        }),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error);
      }
      setState("sent");
    } catch (err) {
      setError((err instanceof Error && err.message) || "Something went wrong. Please try again.");
      setState("idle");
    }
  };

  if (state === "sent") {
    return (
      <div role="status">
        <h3 className="text-[34px] font-extrabold leading-[1.1] [font-stretch:112%]">You’re on the list</h3>
        <p className="mt-4 text-[19px]">
          {phone === "android"
            ? "I’ll email your Google Play link when the test opens."
            : "There’s no iPhone version yet. I’ll email you if that changes."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <fieldset className="min-w-0" aria-describedby={gameError ? "game-error" : undefined}>
        <legend className={legend}>What do you want to test?</legend>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {games.map(({ slug, title, status, cover, coverExists }, i) => {
            const on = picked.includes(slug);
            return (
              <label
                key={slug}
                className={cn(
                  "relative flex cursor-pointer flex-col overflow-hidden rounded-xl outline-2 outline-[#c3c7d1] transition-[outline-color] hover:outline-[#767b89]",
                  "has-focus-visible:ring-3 has-focus-visible:ring-[#0b3f9f] has-focus-visible:ring-offset-6",
                  i === 0 && "col-span-2",
                  on && "outline-4 outline-[#0b3f9f] hover:outline-[#0b3f9f]"
                )}
              >
                <input
                  type="checkbox"
                  name="games"
                  value={slug}
                  checked={on}
                  onChange={() => toggle(slug)}
                  className="sr-only"
                />
                <span className={cn("relative block bg-[#e4572e]", i === 0 ? "aspect-[5/2]" : "aspect-[8/5]")}>
                  {coverExists ? (
                    <Image src={cover} alt="" fill sizes={i === 0 ? "(min-width: 640px) 480px, 90vw" : "(min-width: 640px) 240px, 45vw"} className="object-cover" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-end p-3 text-[clamp(24px,7vw,36px)] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#1a0701] [font-stretch:118%]"
                    >
                      {title}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full border-2 border-white bg-[#10131c]/45 text-transparent",
                    on && "bg-[#0b3f9f] text-white"
                  )}
                >
                  <Check className="size-5" strokeWidth={3} />
                </span>
                <span className="flex flex-1 flex-col px-3 py-2.5 leading-snug">
                  <span className="font-bold">{title}</span>
                  <span className="text-[15px] text-[#474c5a]">{status}</span>
                </span>
              </label>
            );
          })}
        </div>
        {gameError && (
          <p id="game-error" role="alert" className="mt-3 text-base font-semibold text-[#a8200d]">
            Pick at least one.
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="name" className={cn(legend, "block")}>
          First name
        </label>
        <input id="name" name="name" type="text" autoComplete="given-name" maxLength={80} required className={field} />
      </div>

      <div>
        <label htmlFor="email" className={cn(legend, "block")}>
          Google account email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@gmail.com"
          maxLength={254}
          required
          className={field}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="min-w-0">
        <legend className={legend}>Your phone</legend>
        <div className="flex flex-wrap gap-x-7">
          {[
            ["android", "Android"],
            ["iphone", "iPhone"],
          ].map(([value, label]) => (
            <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input
                type="radio"
                name="phone"
                value={value}
                checked={phone === value}
                onChange={() => setPhone(value)}
                className="size-5 accent-[#0b3f9f]"
              />
              {label}
            </label>
          ))}
        </div>
        {phone === "iphone" && (
          <p className="mt-2 text-base text-[#474c5a]">There’s no iPhone version yet. I’ll email you if that changes.</p>
        )}
      </fieldset>

      <div>
        <button
          type="submit"
          onClick={checkGames}
          disabled={state === "sending"}
          className="min-h-14 w-full cursor-pointer rounded-[10px] bg-[#0b3f9f] text-[19px] font-bold text-white transition-colors hover:bg-[#08327f] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#0b3f9f] disabled:cursor-default disabled:opacity-70"
        >
          {state === "sending" ? "Joining…" : "Join the list"}
        </button>
        {error && (
          <p role="alert" className="mt-3 text-base font-semibold text-[#a8200d]">
            {error}
          </p>
        )}
        <p className="mt-4 text-[15px] text-[#474c5a]">
          I only use your email for these tests. Write to me any time and I’ll delete it.
        </p>
      </div>
    </form>
  );
}
