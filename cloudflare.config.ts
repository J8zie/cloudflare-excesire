import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ mode }) => ({
  worker: {
    name: "davao-events-api",
    entrypoint,
    compatibilityDate: "2026-09-27",
    env: {
      // Binding names must match the Env type in src/index.ts
      DB: bindings.d1({ name: "davao-events" }),
      EVENT_MEDIA: bindings.r2({ name: "event-media" }),
      APP_ENV: bindings.text(mode ?? "development"),
      R2_PUBLIC_BASE_URL: bindings.text("http://localhost:5173"),
      JWT_SECRET: bindings.secret(),
    },
  },
}));