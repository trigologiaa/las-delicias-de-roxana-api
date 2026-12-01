import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { describe, expect, it } from "vitest";
import { Env } from "../../../../src/shared/infrastructure/config/env";
import { EnvValidator } from "../../../../src/shared/infrastructure/config/env.validator";

describe(".env.example", (): void => {
  it("provides every variable the API needs to start", async (): Promise<void> => {
    const example: NodeJS.Dict<string> = parseEnv(
      await readFile(".env.example", "utf8"),
    );
    const validate: () => Env = (): Env => new EnvValidator().validate(example);

    expect(validate).not.toThrow();
  });
});
