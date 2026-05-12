import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import firebaseRulesPlugin from "@firebase/eslint-plugin-security-rules";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([
    {
      ignores: ['dist/**/*']
    },
    {
      files: ["**/*.{js,mjs,cjs,ts,tsx}"],
      rules: {
        "@next/next/no-html-link-for-pages": "off"
      }
    },
    ...next,
    firebaseRulesPlugin.configs['flat/recommended']
]);
