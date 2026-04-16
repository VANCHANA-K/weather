export default [
  {
    ignores: [
      "docs/**",
      "backend/node_modules/**",
      "backend/package-lock.json",
    ],
  },
  {
    files: [
      "frontend/**/*.js",
      "components/**/*.js",
      "services/**/*.js",
      "utils/**/*.js",
    ],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly",
        document: "readonly",
        fetch: "readonly",
        window: "readonly",
      },
    },
    rules: {
      "no-unused-vars": [
        "error",
        { "argsIgnorePattern": "^_", "caughtErrors": "none" }
      ],
    },
  },
  {
    files: [
      "backend/**/*.js",
      "tests/**/*.js",
      "*.js",
    ],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly",
        process: "readonly",
        setTimeout: "readonly",
      },
    },
    rules: {
      "no-unused-vars": [
        "error",
        { "argsIgnorePattern": "^_", "caughtErrors": "none" }
      ],
    },
  },
];
