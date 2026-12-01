import nestjs from "@darraghor/eslint-plugin-nestjs-typed";
import eslint from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import biome from "eslint-config-biome";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", "coverage/"]),
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  eslint.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  unicorn.configs.recommended,
  sonarjs.configs.recommended,
  { extends: [nestjs.configs.flatRecommended], files: ["**/*.ts"] },
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  biome,
  {
    files: ["**/*.ts"],
    rules: {
      "@darraghor/nestjs-typed/api-method-should-specify-api-operation":
        "error",
      "@darraghor/nestjs-typed/sort-module-metadata-arrays": "error",
      "@darraghor/nestjs-typed/use-correct-endpoint-naming-convention": [
        "error",
        { caseFormat: "kebab-case", checkPluralization: false },
      ],
      "@darraghor/nestjs-typed/use-dependency-injection": "error",
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/explicit-function-return-type": [
        "error",
        {
          allowExpressions: false,
          allowHigherOrderFunctions: false,
          allowTypedFunctionExpressions: false,
        },
      ],
      "@typescript-eslint/explicit-member-accessibility": "error",
      "@typescript-eslint/explicit-module-boundary-types": "error",
      "@typescript-eslint/member-ordering": "error",
      "@typescript-eslint/no-extraneous-class": [
        "error",
        { allowWithDecorator: true },
      ],
      "@typescript-eslint/no-inferrable-types": "off",
      "@typescript-eslint/prefer-readonly": "error",
      "@typescript-eslint/promise-function-async": "error",
      "@typescript-eslint/strict-boolean-expressions": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      // Deprecated upstream, but it is the only rule that requires a type on every declaration.
      "@typescript-eslint/typedef": [
        "error",
        {
          arrayDestructuring: true,
          arrowParameter: true,
          memberVariableDeclaration: true,
          objectDestructuring: true,
          parameter: true,
          propertyDeclaration: true,
          variableDeclaration: true,
          variableDeclarationIgnoreFunction: false,
        },
      ],
      "unicorn/name-replacements": [
        "error",
        {
          allowList: {
            app: true,
            DotEnvFile: true,
            e2e: true,
            env: true,
            Env: true,
            moduleRef: true,
          },
        },
      ],
      "unicorn/consistent-class-member-order": "off",
      "unicorn/no-null": "off",
    },
  },
  {
    files: ["src/**/*.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          message: "Model behaviour as a class instead of exporting functions.",
          selector: "ExportNamedDeclaration > FunctionDeclaration",
        },
        {
          message: "Throw a domain specific error class.",
          selector: "ThrowStatement > NewExpression[callee.name='Error']",
        },
      ],
    },
  },
  {
    files: ["test/**/*.ts"],
    ...vitest.configs.all,
  },
  {
    files: ["test/**/*.ts"],
    rules: {
      "vitest/no-hooks": "off",
      "vitest/prefer-describe-function-title": "off",
      "vitest/prefer-expect-assertions": "off",
      "vitest/prefer-lowercase-title": [
        "error",
        { ignoreTopLevelDescribe: true },
      ],
    },
  },
  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      globals: { module: "writable" },
    },
  },
);
