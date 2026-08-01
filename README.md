# Fake Direct Leak Generator

A playful parody generator for completely fictional game-showcase leaks. Pick favorite franchises, choose a reproducible seed or roll a random one, and watch an anonymous rumor thread fill with dubious claims, skepticism, jokes, corrections, and backpedaling.

This project is not affiliated with, authorized by, or endorsed by Nintendo or any other game publisher. Every generated result is labeled fake/parody.

## What this is

- A polished evolution of the original Fake Direct Leak Generator web toy.
- A deterministic rumor and conversation simulation written in TypeScript.
- A local-first browser AI experiment where AI is an optional wording layer.
- A prototype for structured NPC gossip and dialogue systems.

The app is a static SolidJS/Vite site. It has no backend, private keys, accounts, analytics, or paid API dependency.

## Run locally

Requirements: a current Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

The `dist/` directory is a self-contained static build. Vite uses relative asset paths so it can be served from a domain root or repository subpath.

## Why deterministic generation is first-class

Classic mode resolves every generation to a string seed. That seed is hashed and fed to a small, repository-owned pseudo-random number generator. Titles, facts, speakers, reply relationships, timestamps, typos, and post numbers all use that generator—never `Math.random()` or the live clock.

The same seed, favorite franchises, and settings therefore produce the same Classic thread. Random mode simply creates a cryptographically random seed and feeds it into the same pipeline. Shared links contain the resolved seed and normalized options.

## Favorite franchises

Favorites are weighted preferences rather than strict filters. Selected topics are substantially more likely to become showcase claims, while unselected adjacent surprises remain possible. Higher chaos increases that surprise weight. Legacy sequel, remake, hardware, third-party, and typo material is represented as announcement behavior rather than as unrelated “favorite” checkboxes.

## Thread simulation

Generation is split into pure stages:

1. Create a fake showcase and structured claims.
2. Convert claims into knowledge atoms with truth and uncertainty states.
3. Create anonymous speakers with different confidence, honesty, detail, clout, nostalgia, and typo traits.
4. Assign imperfect knowledge and mutate a subset of rumors.
5. Plan dialogue acts and reply relationships.
6. Render the OP and replies from safe, curated phrase pools.
7. Reveal the already-generated comments over time.

The reveal queue never generates or changes content. “Show all” only changes visibility, and reduced-motion preferences skip the incremental animation.

## Local AI mode

Local AI is an optional rewrite layer powered by WebLLM and WebGPU. The deterministic engine still owns all facts, titles, speaker roles, timestamps, IDs, and reply relationships. The model receives those locked items and may rewrite body text for variety.

- Inference runs in the browser; there is no cloud inference or API key.
- WebLLM is loaded only after Local AI is selected and generation begins.
- The first model download can be large and slow.
- Rewrites are validated for shape, preserved reply markers, locked codename, length, and unsafe language.
- Unsupported WebGPU, model errors, malformed output, and safety failures fall back to Classic wording.

The structured result is reproducible in Local AI mode, but model-rewritten wording is best-effort and may vary between runtimes.

## Browser and WebGPU limitations

Classic mode works in ordinary modern browsers and does not require WebGPU. Local AI support depends on the browser, graphics driver, available memory, and WebLLM model compatibility. A model may consume significant download bandwidth and device memory. The UI reports progress and leaves Classic output available during failure.

## Why no backend is required

The deterministic simulation, content library, renderer, URL state, and optional model runtime are all shipped as static browser code. That keeps deployment inexpensive, makes Classic mode work offline after assets are cached by the browser, and avoids transmitting generated prompts or results to an application server.

## NPC dialogue applications

The same architecture can drive game gossip without asking a language model to own game state. A game can create facts, decide which characters know them, distort those facts according to personality, plan dialogue intent, and then render text through templates or an optional local model. The structured world remains authoritative and testable.

## Limitations

- Phrase pools are finite, so frequent use will expose recurring patterns.
- Weighted favorites do not guarantee every selected franchise appears.
- The language filter is deliberately conservative and is not a general moderation system.
- Local model output and performance vary by browser and hardware.
- The bundled Gilroy font predates this migration; its redistribution provenance should be verified before unrelated commercial reuse.

## Future ideas

- More announcement and reply pools without increasing the number of controls.
- Exportable thread images and accessible print styling.
- More explicit rumor-graph visualization for development/debug builds.
- Multiple small local model choices with clear memory estimates.
- Persistence for favorite presets and hand-authored community content packs.
