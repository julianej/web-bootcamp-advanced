import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    root: "./",
    include: ["test/**/*.e2e-spec.ts"],
    fileParallelism: false,
    env: {
      DATABASE_URL: "postgres://postgres:postgres@localhost:5433/retrobid_test",
      TZ: "Europe/Berlin",
    },
  },
});