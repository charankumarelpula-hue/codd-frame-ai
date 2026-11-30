// CODD FRAME secure AI video proxy for Cloudflare Workers
// Set these Worker secrets/variables in Cloudflare:
// FAL_KEY = your fal API key (secret)
// APP_TOKEN = a long random app access token (secret)
// ALLOWED_ORIGIN = https://charankumarelpula-hue.github.io

const MODEL = "fal-ai/wan/v2.7/text-to-video";
const FAL_BASE = "https://queue.fal.run/" + MODEL;

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "https://charankumarelpula-hue.github.io";
  const allowOrigin = origin === allowed ? origin : allowed;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,X-App-Token",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, headers || {})
  });
}
export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    if (url.pathname === "/health") return json({ ok: true, service: "CODD FRAME AI video backend" }, 200, cors);
    if (!env.FAL_KEY || !env.APP_TOKEN) return json({ error: "Worker setup incomplete. Add FAL_KEY and APP_TOKEN secrets." }, 503, cors);
    if (request.headers.get("X-App-Token") !== env.APP_TOKEN) return json({ error: "Invalid App Access Token." }, 401, cors);
    try {
      if (url.pathname === "/api/generate" && request.method === "POST") {
        const body = await request.json();
        const prompt = String(body.prompt || "").trim();
        if (!prompt || prompt.length > 5000) return json({ error: "Prompt must contain 1–5000 characters." }, 400, cors);
        const duration = Math.max(2, Math.min(15, parseInt(body.duration, 10) || 5));
        const resolution = body.resolution === "1080p" ? "1080p" : "720p";
        const ratios = ["16:9", "9:16", "1:1", "4:3", "3:4"];
        const aspect_ratio = ratios.includes(body.aspect_ratio) ? body.aspect_ratio : "16:9";
        const response = await fetch(FAL_BASE, {
          method: "POST",
          headers: { "Authorization": "Key " + env.FAL_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            duration,
            resolution,
            aspect_ratio,
            enable_prompt_expansion: true,
            enable_safety_checker: true
          })
        });
        const data = await response.json();
        return json(data, response.status, cors);
      }
      if (url.pathname === "/api/status" && request.method === "GET") {
        const id = url.searchParams.get("request_id") || "";
        if (!/^[a-zA-Z0-9-]{8,100}$/.test(id)) return json({ error: "Invalid request_id." }, 400, cors);
        const response = await fetch(FAL_BASE + "/requests/" + encodeURIComponent(id) + "/status", {
          headers: { "Authorization": "Key " + env.FAL_KEY }
        });
        return json(await response.json(), response.status, cors);
      }
      if (url.pathname === "/api/result" && request.method === "GET") {
        const id = url.searchParams.get("request_id") || "";
        if (!/^[a-zA-Z0-9-]{8,100}$/.test(id)) return json({ error: "Invalid request_id." }, 400, cors);
        const response = await fetch(FAL_BASE + "/requests/" + encodeURIComponent(id), {
          headers: { "Authorization": "Key " + env.FAL_KEY }
        });
        return json(await response.json(), response.status, cors);
      }
      return json({ error: "Not found." }, 404, cors);
    } catch (error) {
      return json({ error: error && error.message ? error.message : "Unexpected backend error." }, 500, cors);
    }
  }
};
