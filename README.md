# MOSHARROF Universal Reader

A multilingual, multi-text reading and research chatbot for exploring primary texts, carefully reviewed translations, summaries, and evidence-aware answers.

## Current status

This repository contains the first interactive prototype with a live connection to the existing MOSHARROF Cloudflare AI Worker. It demonstrates the reading/chat experience with a small, clearly labelled sample catalogue. It is **not** a complete religious-text corpus and does not yet have retrieval access to verified full texts or approved translations.

## Principles

- Preserve original-language text and identify its edition/source.
- Keep original text, translation editions, summaries, and commentary as separate records.
- Never present machine-generated translations as verified.
- Preserve uncertainty, variant readings, provenance, and review history.
- Respect copyright and source licences; do not copy modern copyrighted translations without permission.
- Clearly distinguish primary text, translation, scholarly interpretation, and chatbot-generated explanation.

## Run locally

Open `index.html` in a modern browser. No build step or external dependency is required. The AI chat requires network access to the MOSHARROF Worker; the provider API keys remain server-side.

## Planned modules

1. Library and work catalogue
2. Original-text reader
3. Translation workspace and review queue
4. Search, concordance, and linguistic analysis
5. Live AI chatbot (general model; corpus-grounded retrieval is a later phase)
6. Summaries and key-point extraction
7. Provenance, licensing, and audit trail

See [the architecture](docs/architecture.md) and [data policy](docs/data-policy.md).
