/** The Mira games are their own Vercel project. /mira shows them on this domain. */
export const MIRA_ORIGIN = "https://mira-last-lantern.vercel.app";

/**
 * Serves a game's page from this domain. The games use relative paths and expect an address that ends in a slash,
 * which Next.js removes, so a <base> tag sets the folder instead. next.config.ts passes on the pictures and scripts.
 */
export async function miraPage(path: "/" | "/2/") {
  const res = await fetch(MIRA_ORIGIN + path, { next: { revalidate: 300 } }).catch(() => null);
  if (!res?.ok) return new Response("The game isn’t loading right now. Please try again in a minute.", { status: 502 });
  const html = (await res.text()).replace(/<head>/i, `<head><base href="/mira${path}">`);
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=300" },
  });
}
