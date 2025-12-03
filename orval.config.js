import { defineConfig } from "orval";

export default defineConfig({
  client: {
    input: "./openapi.json",
    output: {
      target: "./src/generated.ts",
      schemas: "./src/model",
    },
  },
});
