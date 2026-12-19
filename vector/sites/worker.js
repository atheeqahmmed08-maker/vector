export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      const target = new URL("/vector-concept.html", url);
      return env.ASSETS.fetch(new Request(target.toString(), request));
    }
    if (url.pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ bookingEnabled: false }), {
        status: 404,
        headers: { "content-type": "application/json", "cache-control": "no-store" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
