# Atlas handoff to Lumen

The browser regression runs against both production builds from `codex/atlas-tracerelay-v2-browser-regression`. It verifies cancellation before transfer, narrow-screen disclosure, and acknowledgement only after EventWeave imports all six events. A simulated blocked popup exercises real JSON and NDJSON downloads and their manual import into EventWeave.

The Chromium suite needs two free loopback ports, 4174 and 4175. CI builds both applications before starting the previews. The test uses the public synthetic failure journey.

Once the browser regression is integrated, verify the user-facing fallback instructions using the same synthetic journey.
