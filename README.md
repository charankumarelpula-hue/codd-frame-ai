# CODD FRAME AI Studio

A browser-based creative planning studio for story ideas, scene breakdowns, character consistency, cinematic camera direction, sound plans and video prompts.

Website: https://charankumarelpula-hue.github.io/codd-frame-ai/

## Files
- `index.html` — studio structure and tool forms.
- `style.css` — responsive light-theme layout, dashboard cards and workspace styling.
- `script.js` — story, scene, character, cinematic, sound, video-plan and ChatGPT UI logic.
- `index-new.html` — redirects to the main studio.

## Important
This free static website prepares prompts and production plans. It does not itself render video, generate images, or synthesize audio. Those require separate services.

## Real AI video generation setup (required once)

The Video Creator can now send each generated scene to **fal / WAN 2.7 text-to-video**. GitHub Pages is static hosting, so the fal secret must stay on a separate backend. Do not paste a fal API key into the website or commit it to GitHub.

1. Create a fal account and an API key at https://fal.ai/dashboard/keys. Video generation uses paid credits; check the current model pricing and your balance before generating.
2. In Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Worker** → **Deploy** → **Edit code**.
3. Replace the sample code with the complete contents of `cloudflare-worker.js`, then save and deploy.
4. In the Worker settings, add these variables/secrets:
   - `FAL_KEY` — Secret containing your fal API key (video generation).\n   - `OPENAI_API_KEY` — Secret containing your OpenAI API key (ChatGPT Creative Assistant).
   - `APP_TOKEN` — Secret containing a long random password you create. This is the website-to-worker access token, not your fal key.
   - `ALLOWED_ORIGIN` — `https://charankumarelpula-hue.github.io`
5. Copy the Worker URL (for example, `https://your-worker.your-account.workers.dev`).
6. Open the CODD FRAME website → **08 · Video Creator** or **09 · ChatGPT Creative Assistant**. Paste the Worker URL and the same `APP_TOKEN` into the connection fields. Build scenes from your story and click **GENERATE REAL AI VIDEO FOR ALL SCENES**.

The Worker exposes `/api/chat` through the OpenAI Responses API for the ChatGPT assistant. OpenAI API billing is separate from a ChatGPT subscription. The Worker sends one WAN 2.7 request per scene and checks the queue until each clip is ready. Each generated clip is shown with playback and a download link. WAN 2.7 supports 2–15 second clips at 720p or 1080p and can generate matching audio. The website's 4K export option upscales the assembled browser export; it is **not native 4K AI generation**. Browser export support and audio mixing depend on the browser/device. Keep the page open while scenes generate.

Official API reference: https://fal.ai/models/fal-ai/wan/v2.7/text-to-video/api
