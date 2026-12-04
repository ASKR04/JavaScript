# TraceRelay

TraceRelay is a privacy-first local capture companion for EventWeave. A developer explicitly starts one bounded browser capture, reproduces a workflow, reviews the approved and protected fields locally, then exports an EventWeave-compatible JSON or NDJSON file. Version two is adding an explicit, user-confirmed local handoff while preserving manual files as the fallback.

The approved version-one boundary is intentionally narrow: no invisible production recording, automatic upload, monitoring backend, trace-ID lookup, proprietary log links, company data, or arbitrary DOM capture.

## Version-one result

The product experience now connects the protected capture core to an explicit synthetic demo. It provides:

- a responsive review workspace with a summary of events, actors, types, and protected fields;
- an ordered, keyboard-operable event sequence and synchronized selected-event details;
- explicit allowed, masked, and removed attribute treatments;
- visible start/stop state and separate successful and failed profile-save journeys;
- human-confirmed JSON and NDJSON downloads for manual EventWeave upload;
- tested browser-download orchestration with temporary URL cleanup and actionable permission-failure feedback;
- an executable compatibility contract that imports generated JSON and NDJSON through EventWeave and proves identical event order, parent links, and protected values;
- a versioned local-handoff contract that validates with EventWeave before confirmation, discloses the exact protected payload, sends nothing until confirmed, and preserves recoverable cancellation and retry states;
- accessible status announcements, locked controls outside valid lifecycle states, and responsive 44 px controls;
- server-rendered accessibility coverage plus journey, privacy, filename, export, browser-boundary, and cross-project compatibility tests.

Atlas's first core increment now provides the non-visual recording boundary behind that review:

- explicit `start`, `record`, and `stop` lifecycle states with stable trace, session, and event identifiers;
- a hard event-count limit that rejects new evidence instead of evicting accepted parents;
- product-neutral, parent-linked event inputs aligned with EventWeave's version-one contract;
- default-deny attribute protection, configurable masking, and unconditional removal of sensitive keys;
- isolated review snapshots plus deterministic EventWeave-compatible JSON and NDJSON serialization;
- focused lifecycle, validation, privacy, ordering, compatibility, and size-limit tests.

No recording occurs automatically. Starting a new capture clears the prior generated journey, the user chooses one synthetic outcome, and export remains unavailable until that capture is explicitly stopped.

## If EventWeave cannot open

Keep the stopped capture open so you can use the same reviewed data. If your browser blocks the popup, you can allow it and choose **Retry local handoff**, or move the trace manually:

1. In TraceRelay, choose **Download reviewed JSON** or **Download reviewed NDJSON**.
2. Open EventWeave separately and choose **Select or drop a trace**.
3. Select the file you just downloaded. EventWeave reads and validates it in the browser.

To try the fallback with the public demo, choose **Start new capture**, **Run failure journey**, then **Stop and review**. After manually importing either file format, EventWeave shows six events, including **Profile update failed: service unavailable**.

## Version two boundary

The v2 flow prepares a local-only handoff message from a stopped capture and validates it with EventWeave's production parser before it can be confirmed. The visible disclosure includes exact event content and protected attributes, byte and event counts, actors, event types, and counts for fields removed or masked before transfer. Preparation has no side effect. After explicit confirmation, TraceRelay opens EventWeave at an exact origin, waits for a matching readiness message, transfers the protected JSON with `postMessage`, and completes only after EventWeave independently parses and acknowledges it. Foreign origins, unrelated windows, and mismatched handoff IDs are ignored. Cancellation closes a pending tab; timeout, blocked-popup, and parser failures retain the reviewed payload for retry. JSON and NDJSON downloads remain available throughout.

Version one is feature-complete on `oct_release`. See [the closeout review](./docs/closeout.md) for the completed scope, final browser regression, retrospective, deferred ideas, and release boundary.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm test
npm run build
```

The current locked dependency graph reports zero known npm audit vulnerabilities. TraceRelay uses Vitest 5 and Vite 7.3.7, including the fixed Windows development-server boundary.

See [architecture.md](./docs/architecture.md) for the approved boundaries and current data flow.
