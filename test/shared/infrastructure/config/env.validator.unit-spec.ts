import { describe, expect, it } from "vitest";
import { Env } from "../../../../src/shared/infrastructure/config/env";
import { EnvValidator } from "../../../../src/shared/infrastructure/config/env.validator";

describe("EnvValidator", (): void => {
  it("names the missing variable", (): void => {
    const source: Record<string, string> = { PORT: "3000" };
    const validate: () => Env = (): Env => new EnvValidator().validate(source);

    expect(validate).toThrow("Invalid environment: DATABASE_URL");
  });

  it("exposes the port as a number", (): void => {
    const source: Record<string, string> = {
      DATABASE_URL: "postgresql://user:secret@localhost:5432/db",
      PORT: "4000",
    };
    const env: Env = new EnvValidator().validate(source);

    expect(env.port).toBe(4000);
  });
});
