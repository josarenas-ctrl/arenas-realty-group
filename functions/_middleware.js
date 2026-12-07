export async function onRequest(context) {
  const host = new URL(context.request.url).hostname;
  if (host.endsWith(".pages.dev")) {
    return new Response("No disponible", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return context.next();
}
