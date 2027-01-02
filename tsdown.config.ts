import { defineConfig } from "tsdown";

export default defineConfig({
  dts: {
    generator: "tsgo",
  },
  entry: ["./src/index.ts"],
  exports: true,
  format: {
    esm: {
      target: ["es2023"],
    },
    umd: {
      target: ["es2017"],
      outputOptions: {
        name: "GiftExchange",
        entryFileNames: "giftexchange.umd.js",
      },
      minify: true,
    },
  },
  publint: {
    level: "error",
  },
  attw: {
    level: "error",
  },
});
