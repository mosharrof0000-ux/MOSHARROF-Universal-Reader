# Live AI integration

## Existing backend reused
The frontend calls the existing MOSHARROF Cloudflare Worker rather than exposing provider credentials in the browser.

- Worker: `mosharrof-screenshot-analysis`
- Health: `GET https://mosharrof-screenshot-analysis.mosharrof0000.workers.dev/health`
- Chat: `POST https://mosharrof-screenshot-analysis.mosharrof0000.workers.dev/chat`
- Provider order in the Worker: Gemini -> Cloudflare Workers AI -> Groq -> OpenRouter.
- The Worker reports provider configuration through its health response; the frontend never receives secret values.

## Request contract
The frontend sends JSON with:
- `text`: the user question plus Universal Reader evidence rules and selected-work metadata.
- `history`: a bounded recent conversation array.
- `provider: "auto"`: use the Worker’s configured provider fallback.

Successful response requires `ok: true`, `text`, `provider`, and `model`.

## Security and CORS
The existing Worker allows the origin `https://mosharrof0000-ux.github.io`, which is the GitHub Pages origin used by repositories under this account. Provider keys remain in Cloudflare Worker secrets. Never add them to `app.js`, HTML, or repository files.

## Evidence limitations
This connects a general-purpose model, not a retrieval-augmented sacred-text database. The model can explain general concepts but must not claim that it retrieved an exact passage from a verified corpus. Exact quotations and edition-specific translations require the source corpus and approved edition to be integrated later.

## Verification
On page load, the UI requests `/health` and displays provider availability. On each chat submission, it calls `/chat`; provider/model metadata is displayed with the answer. A failed request is shown as an error rather than replaced with a fabricated local answer.
