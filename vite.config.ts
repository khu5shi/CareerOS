// @lovable.dev/vite-tanstack-config defaults to Cloudflare Workers.
// For Vercel we override the nitro preset to `vercel`, which emits
// `.vercel/output/` in the Build Output API v3 format that Vercel expects.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro: {
    preset: "vercel",
  },
});
