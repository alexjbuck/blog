import js from "@eslint/js";
import css from "eslint-plugin-css";
import html from "eslint-plugin-html";
import toml from "eslint-plugin-toml";
import globals from "globals";
import * as tomlParser from "toml-eslint-parser";

export default [
  { ignores: ["public/**", "**/*.md", ".pnp.*", ".yarn/**"] },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.html"],
    plugins: { html },
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["**/*.css"],
    plugins: { css },
    rules: {
      "css/no-dupe-properties": "error",
      "css/property-no-unknown": "error",
    },
  },
  {
    files: ["**/*.toml"],
    plugins: { toml },
    languageOptions: { parser: tomlParser },
    rules: {
      "toml/keys-order": "error",
      "toml/tables-order": "error",
    },
  },
];
