# Architecture — first prototype

## Product goal
A multi-work reading and research companion that can answer questions against identified primary-text editions, translation editions, and reviewed research notes.

## Layers
- **Presentation:** responsive web reader/chat UI.
- **Catalogue:** work, tradition, language, script, edition, canon/collection metadata.
- **Corpus:** immutable source text segmented by book/chapter/verse/line/stanza as appropriate.
- **Translation:** independent translation editions, candidate drafts, review decisions, and version history.
- **Research:** lexical entries, morphology, commentary, claims, evidence, variants, and summaries.
- **Assistant:** retrieval-grounded question answering with citations and explicit uncertainty.
- **Governance:** licences, provenance, audit events, reviewer roles, and correction proposals.

## Data hierarchy
`Tradition -> Work -> Edition -> TextUnit -> Segment`
`TextUnit -> TranslationEdition -> TranslationUnit`
`TextUnit -> Evidence / Variant / Commentary / Summary`

The hierarchy must be flexible: not every tradition uses the same chapter/verse structure. Preserve source-native identifiers alongside internal IDs.

## Chat request flow
1. Identify the selected work and edition (or ask if ambiguous).
2. Classify the request: lookup, translation, summary, comparison, or interpretation.
3. Retrieve relevant source units and approved translations.
4. Retrieve supporting research/evidence with provenance.
5. Compose an answer that labels quotation, translation, summary, and interpretation separately.
6. Return citations to exact work/edition/unit and disclose uncertainty or missing evidence.
7. Record feedback and review proposals without overwriting source records.

## Current implementation
The UI is static HTML/CSS/JavaScript with a small hand-authored demo catalogue. Chat requests are sent to the existing MOSHARROF Cloudflare Worker at `/chat`; the Worker currently routes through Gemini, Cloudflare Workers AI, Groq, and OpenRouter fallbacks. The browser checks `/health` for provider availability. Provider secrets remain in Worker environment secrets.

This is a general-model connection, not corpus-grounded retrieval. No full sacred-text corpus, approved translation edition, or production database is connected yet. The UI instructs the model not to invent exact quotations or claim it has retrieved verified text.

## Next integration phase
Add a versioned source corpus, translation editions, search/retrieval service, and citation payloads. The backend adapter must support provider replacement without changing the reader UI. Never put provider API keys in browser JavaScript.
