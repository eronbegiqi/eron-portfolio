import { Resend } from "resend";
import { NextResponse } from "next/server";
import { games, type Game } from "@/data/games";

const segmentName = (game: Game) => `${game.title} testers`;

/** Finds the Resend segment for each game, and creates the ones that don't exist yet. */
async function segmentIds(resend: Resend, chosen: Game[]) {
  const { data, error } = await resend.segments.list({ limit: 100 });
  if (error) throw new Error(error.message);

  const ids: string[] = [];
  for (const game of chosen) {
    const name = segmentName(game);
    const existing = data.data.find((segment) => segment.name === name);
    if (existing) {
      ids.push(existing.id);
      continue;
    }
    const created = await resend.segments.create({ name });
    if (created.error) throw new Error(created.error.message);
    ids.push(created.data.id);
  }
  return ids;
}

/** Only Android testers go into a game's segment, so each segment can be used for Google Play invites. */
async function saveContact(resend: Resend, tester: { name: string; email: string }, chosen: Game[]) {
  const segments = await segmentIds(resend, chosen);
  const { error } = await resend.contacts.create({
    email: tester.email,
    firstName: tester.name,
    segments: segments.map((id) => ({ id })),
  });
  if (!error) return;
  if (!segments.length) throw new Error(error.message);

  // The address may already be a contact, for example someone who comes back for a second game.
  for (const segmentId of segments) {
    const added = await resend.contacts.segments.add({ email: tester.email, segmentId });
    if (added.error) throw new Error(`${error.message} / ${added.error.message}`);
  }
}

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  // People never see this field, so only bots fill it in.
  if (body.website) return NextResponse.json({ success: true });

  const name = text(body.name, 80);
  const email = text(body.email, 254).toLowerCase();
  const phone = body.phone === "iphone" ? "iPhone" : "Android";
  const chosen = games.filter((game) => Array.isArray(body.games) && body.games.includes(game.slug));

  if (!name || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) {
    return NextResponse.json({ error: "Please check your name and email." }, { status: 400 });
  }
  if (!chosen.length) {
    return NextResponse.json({ error: "Pick at least one game." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY) {
    console.error("Tester signup failed: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Signup isn’t working right now. Please try again later." }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  let listError = "";
  try {
    await saveContact(resend, { name, email }, phone === "Android" ? chosen : []);
  } catch (err) {
    listError = err instanceof Error ? err.message : String(err);
    console.error("Could not save tester to Resend:", listError);
  }

  const { error: emailError } = await resend.emails.send({
    from: "Game Testers <onboarding@resend.dev>",
    to: "eronbegiqi8@gmail.com",
    replyTo: email,
    subject: `New tester: ${name} (${phone})`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Games: ${chosen.map((game) => game.title).join(", ")}`,
      "",
      listError
        ? `NOT saved to your Resend contacts, so keep this email. Reason: ${listError}`
        : "Saved to your Resend contacts.",
    ].join("\n"),
  });
  if (emailError) console.error("Could not send tester email:", emailError.message);

  // One of the two is enough to keep the signup. With neither, the person has to try again.
  if (listError && emailError) {
    return NextResponse.json({ error: "Signup isn’t working right now. Please try again later." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
