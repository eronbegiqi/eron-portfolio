import { Resend } from "resend";
import { NextResponse } from "next/server";
import { games, type Game } from "@/data/games";

// Resend's free plan allows three segments, so everyone shares one. The property says what each person picked.
const SEGMENT = "App testers";
const PROPERTY = "testing";

async function segmentId(resend: Resend) {
  const { data, error } = await resend.segments.list({ limit: 100 });
  if (error) throw new Error(error.message);
  const existing = data.data.find((segment) => segment.name === SEGMENT);
  if (existing) return existing.id;
  const created = await resend.segments.create({ name: SEGMENT });
  if (created.error) throw new Error(created.error.message);
  return created.data.id;
}

async function ensureProperty(resend: Resend) {
  const { data, error } = await resend.contactProperties.list({ limit: 100 });
  if (error) throw new Error(error.message);
  if (data.data.some((property) => property.key === PROPERTY)) return;
  const created = await resend.contactProperties.create({ key: PROPERTY, type: "string" });
  if (created.error) throw new Error(created.error.message);
}

/** Only Android testers go into the segment, so it can be used for Google Play invites. */
async function saveContact(resend: Resend, tester: { name: string; email: string; android: boolean }, chosen: Game[]) {
  const { name, email, android } = tester;
  await ensureProperty(resend);
  const segment = android ? await segmentId(resend) : null;
  const picks = chosen.map((game) => game.title);

  const found = await resend.contacts.get({ email });
  if (found.error && found.error.name !== "not_found") throw new Error(found.error.message);

  if (!found.data) {
    const { error } = await resend.contacts.create({
      email,
      firstName: name,
      properties: { [PROPERTY]: picks.join(", ") },
      segments: segment ? [{ id: segment }] : [],
    });
    if (error) throw new Error(error.message);
    return;
  }

  // Someone who comes back for another game keeps what they picked before.
  const before = String(found.data.properties?.[PROPERTY]?.value ?? "").split(", ").filter(Boolean);
  const { error } = await resend.contacts.update({
    email,
    properties: { [PROPERTY]: [...new Set([...before, ...picks])].join(", ") },
  });
  if (error) throw new Error(error.message);
  if (segment) {
    const added = await resend.contacts.segments.add({ email, segmentId: segment });
    if (added.error) throw new Error(added.error.message);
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
    return NextResponse.json({ error: "Pick at least one." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY) {
    console.error("Tester signup failed: RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Signup isn’t working right now. Please try again later." }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  let listError = "";
  try {
    await saveContact(resend, { name, email, android: phone === "Android" }, chosen);
  } catch (err) {
    listError = err instanceof Error ? err.message : String(err);
    console.error("Could not save tester to Resend:", listError);
  }

  const { error: emailError } = await resend.emails.send({
    from: "App Testers <onboarding@resend.dev>",
    to: "eronbegiqi8@gmail.com",
    replyTo: email,
    subject: `New tester: ${name} (${phone})`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Wants to test: ${chosen.map((game) => game.title).join(", ")}`,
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
