import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";

const traceRelayUrl = "http://127.0.0.1:4174";
const eventWeaveUrl = "http://127.0.0.1:4175";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.mjs",
  use: { baseURL: traceRelayUrl },
  webServer: [
    {
      command: "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort",
      cwd: fileURLToPath(new URL(".", import.meta.url)),
      url: traceRelayUrl,
    },
    {
      command: "npm run preview -- --host 127.0.0.1 --port 4175 --strictPort",
      cwd: fileURLToPath(new URL("../eventweave/", import.meta.url)),
      url: eventWeaveUrl,
    },
  ],
});
