import offlinePage from "./offline.html";

// 502 and 504 come from Caddy when the frontend is down, 530 (error 1033) from Cloudflare when cloudflared is
// disconnected.
const UNREACHABLE_STATUSES = new Set([502, 503, 504, 530]);

export default {
  // Proxies every request to the origin and answers page loads with offline.html when the origin is unreachable.
  // Other requests, such as images, keep the original error.
  async fetch(request) {
    let response;
    try {
      response = await fetch(request);
    } catch {
      response = new Response(null, { status: 502 });
    }

    if (isPageLoad(request) && UNREACHABLE_STATUSES.has(response.status)) {
      return new Response(offlinePage, {
        status: 503,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "Retry-After": "300",
          "X-Robots-Tag": "noindex",
        },
      });
    }

    return response;
  },
};

function isPageLoad(request) {
  return request.method === "GET" && (request.headers.get("Accept") ?? "").includes("text/html");
}
