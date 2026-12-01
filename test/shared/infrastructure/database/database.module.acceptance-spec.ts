import { afterEach, describe, expect, it, vi } from "vitest";
import { TestApp } from "../../../support/test-app";

const DATABASE_MESSAGE: RegExp = /database/iu;

describe("Database connection", (): void => {
  afterEach((): void => {
    vi.unstubAllEnvs();
  });

  it("refuses to start when Postgres is unreachable", async (): Promise<void> => {
    vi.stubEnv(
      "DATABASE_URL",
      "postgresql://delicias:delicias@localhost:1/delicias_test",
    );
    const startup: Promise<TestApp> = TestApp.start();

    await expect(startup).rejects.toThrow(DATABASE_MESSAGE);
  });
});
