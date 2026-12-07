export async function onRequest(context) {
  const host = new URL(context.request.url).hostname;
  if (host === "arenas-realty-group.pages.dev" || host.endsWith(".arenas-realty-group.pages.dev")) {
    return new Response("No disponible", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return context.next();
}
