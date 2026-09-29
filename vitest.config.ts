import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // End-to-end tests spawn the real CLI (about a second each, several seconds when the whole suite runs in parallel).
    testTimeout: 60_000,
  },
});
