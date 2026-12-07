import tseslint from "typescript-eslint";

export default [
  { ignores: ["node_modules/", "dist/", "coverage/", "scripts/"] },
  ...tseslint.configs.recommended,
];
