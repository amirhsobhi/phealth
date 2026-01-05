const fs = require("fs");
const path = require("path");

const tsConfig = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "./tsconfig.app.json"), "utf-8")
);

// Create module mapper manually to avoid wildcard issues
// The baseUrl is "src", so we map paths relative to src
const moduleNameMapper = {
  // Handle @/ alias (commonly used, even if not in tsconfig)
  "^@/(.*)$": "<rootDir>/src/$1",
  // Handle specific path mappings from tsconfig
  "^store/(.*)$": "<rootDir>/src/store/$1",
  "^components/(.*)$": "<rootDir>/src/components/$1",
  "^utils/(.*)$": "<rootDir>/src/utils/$1",
  "^assets/(.*)$": "<rootDir>/src/assets/$1",
  "^routes/(.*)$": "<rootDir>/src/routes/$1",
  "^container/(.*)$": "<rootDir>/src/container/$1",
};

module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  moduleNameMapper,
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testPathIgnorePatterns: [
    "<rootDir>/node_modules/",
    "<rootDir>/src/utils/testSetup.tsx",
  ],
  modulePathIgnorePatterns: ["<rootDir>/src/utils/testSetup.tsx"],
  coveragePathIgnorePatterns: ["<rootDir>/src/utils/testSetup.tsx"],
  roots: ["<rootDir>/src"],
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        // Override tsconfig settings for Jest compatibility
        tsconfig: {
          ...tsConfig.compilerOptions,
          // Disable verbatimModuleSyntax for Jest (it conflicts with CommonJS)
          verbatimModuleSyntax: false,
          // Use a module system compatible with Jest
          module: "commonjs",
          moduleResolution: "node",
        },
      },
    ],
  },
};
