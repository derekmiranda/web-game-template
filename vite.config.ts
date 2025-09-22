import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import dsv from "@rollup/plugin-dsv";
import * as path from "path";
import { ngrok } from "vite-plugin-ngrok";
import camelcase from "camelcase";

type UnknownRecord = Record<string, unknown>;

const mapKeys = (
  obj: UnknownRecord,
  fn: (value: unknown, key: string, obj: UnknownRecord) => string
) =>
  Object.keys(obj).reduce((acc, k) => {
    (acc as UnknownRecord)[fn(obj[k], k, obj)] = obj[k];
    return acc;
  }, {});

function camelKeys(obj: UnknownRecord) {
  return mapKeys(obj, (_, key: string) => camelcase(key));
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: "./",
    define: {
      "process.env.MISSING_EFFECTS_WARNING": env.MISSING_EFFECTS_WARNING,
    },
    plugins: [
      dsv({
        processRow: (row) => {
          row = camelKeys(row);

          Object.keys(row).forEach((key) => {
            const value = row[key];
            (row as Record<string, unknown>)[key] = isNaN(+value)
              ? value
              : +value;
          });

          return row;
        },
      }),
      env.VITE_NGROK_TOKEN && ngrok(env.VITE_NGROK_TOKEN),
      react(),
    ].filter(Boolean) as Plugin[],
    resolve: {
      alias: [{ find: "@", replacement: path.resolve(__dirname, "src") }],
    },
  };
});
