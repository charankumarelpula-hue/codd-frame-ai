// CODD FRAME secure Cloudflare Worker: AI video + ChatGPT assistant
// Secrets required:
// APP_TOKEN = shared website access token
// FAL_KEY = fal API key (video generation)
// OPENAI_API_KEY = OpenAI API key (ChatGPT assistant)
// ALLOWED_ORIGIN = https://charankumarelpula-hue.github.io

const MODEL = "fal-ai/wan/v2.7/text-to-video";
const FAL_BASE = "https://queue.fal.run/" + MODEL;

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "https://charankumarelpula-hue.github.io";
  return {
    "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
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
async function readJson(response) {
  const raw = await response.text().catch(() => "");
  if (!raw) return {};
  try { return JSON.parse(raw); }
  catch (_) { return { error: raw.slice(0, 1200) }; }
}
function falError(response, data, operation) {
  const message = data && (data.detail || data.error || data.message);
  if (response.status === 504) {
    return operation + " timed out at fal (504). This usually means the model runner did not become available in time or fal is temporarily overloaded. Wait briefly and submit once again.";
  }
  return message ? String(message) : operation + " failed at fal with HTTP " + response.status + ".";
}
function extractOutputText(data) {
  if (typeof data.output_text === "string") return data.output_text;
  const parts = [];
  for (const item of (data.output || [])) {
    if (item.type === "message") {
      for (const content of (item.content || [])) {
        if (content.type === "output_text" && content.text) parts.push(content.text);
      }
    }
  }
  return parts.join("\n").trim();
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    if (url.pathname === "/health") return json({ ok: true, service: "CODD FRAME AI backend" }, 200, cors);
    if (!env.APP_TOKEN) return json({ error: "Worker setup incomplete: add APP_TOKEN secret." }, 503, cors);
    if (request.headers.get("X-App-Token") !== env.APP_TOKEN) return json({ error: "Invalid App Access Token." }, 401, cors);

    try {
      if (url.pathname === "/api/chat" && request.method === "POST") {
        if (!env.OPENAI_API_KEY) return json({ error: "ChatGPT is not connected yet. Add OPENAI_API_KEY as a Cloudflare Worker secret." }, 503, cors);
        const body = await request.json();
        const message = String(body.message || "").trim();
        if (!message || message.length > 12000) return json({ error: "Message must contain 1–12000 characters." }, 400, cors);
        const language = String(body.language || "English").slice(0, 40);
        const task = String(body.task || "General creative assistant").slice(0, 100);
        const response = await fetch("https://api.openai.com/v1/responses", {
          method: "POST",
          headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "gpt-6.1-terra",
            instructions: "You are the CODD FRAME creative production assistant. Help with storytelling, scene breakdowns, character continuity, cinematic camera direction, sound design and video-generation prompts. Task requested: " + task + ". Reply in " + language + ". Be practical and concise. Do not claim to generate video files.",
            input: message,
            max_output_tokens: 1400
          })
        });
        const data = await readJson(response);
        if (!response.ok) return json({ error: data.error && data.error.message ? data.error.message : "OpenAI API request failed (" + response.status + ")." }, response.status, cors);
        const reply = extractOutputText(data);
        return json({ reply: reply || "The model returned no text. Please try again." }, 200, cors);
      }

      if (url.pathname.startsWith("/api/") && !env.FAL_KEY) {
        return json({ error: "Video generation is not connected yet. Add FAL_KEY as a Cloudflare Worker secret." }, 503, cors);
      }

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
            prompt, duration, resolution, aspect_ratio,
            enable_prompt_expansion: true, enable_safety_checker: true
          })
        });
        const data = await readJson(response);
        if (!response.ok) return json({ error: falError(response, data, "Video request submission"), upstream_status: response.status, timeout_type: response.headers.get("X-Fal-Request-Timeout-Type") || null }, response.status, cors);
        return json(data, response.status, cors);
      }

      if (url.pathname === "/api/status" && request.method === "GET") {
        const id = url.searchParams.get("request_id") || "";
        if (!/^[a-zA-Z0-9-]{8,100}$/.test(id)) return json({ error: "Invalid request_id." }, 400, cors);
        const response = await fetch(FAL_BASE + "/requests/" + encodeURIComponent(id) + "/status", {
          headers: { "Authorization": "Key " + env.FAL_KEY }
        });
        const data = await readJson(response);
        if (!response.ok) return json({ error: falError(response, data, "Video status check"), upstream_status: response.status }, response.status, cors);
        return json(data, response.status, cors);
      }

      if (url.pathname === "/api/result" && request.method === "GET") {
        const id = url.searchParams.get("request_id") || "";
        if (!/^[a-zA-Z0-9-]{8,100}$/.test(id)) return json({ error: "Invalid request_id." }, 400, cors);
        const response = await fetch(FAL_BASE + "/requests/" + encodeURIComponent(id), {
          headers: { "Authorization": "Key " + env.FAL_KEY }
        });
        const data = await readJson(response);
        if (!response.ok) return json({ error: falError(response, data, "Video result retrieval"), upstream_status: response.status }, response.status, cors);
        return json(data, response.status, cors);
      }
      return json({ error: "Not found." }, 404, cors);
    } catch (error) {
      return json({ error: error && error.message ? error.message : "Unexpected backend error." }, 500, cors);
    }
  }
};
