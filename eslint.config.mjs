import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  // Supplied legacy reference files are preserved verbatim, not app source.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "assets/**"]),
]);
