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
The first UI prototype is static HTML/CSS/JavaScript with a small hand-authored demo catalogue. Its answer engine is local keyword routing, not an LLM. No full sacred-text corpus, translation, backend, database, authentication, or external AI API is included yet.

## Planned integration
Use a backend adapter for model providers and a retrieval service. Secrets must remain server-side. Do not put provider API keys in browser JavaScript. The adapter must support provider replacement without changing the reader UI.
