import { afterEach, describe, expect, it, vi } from "vitest";
import { TestApp } from "../../../support/test-app";

describe("Environment configuration", (): void => {
  afterEach((): void => {
    vi.unstubAllEnvs();
  });

  it("refuses to start when DATABASE_URL is missing", async (): Promise<void> => {
    vi.stubEnv("DATABASE_URL", undefined);
    const startup: Promise<TestApp> = TestApp.start();

    await expect(startup).rejects.toThrow("DATABASE_URL");
  });

  it("refuses to start when PORT is not a valid port", async (): Promise<void> => {
    vi.stubEnv("PORT", "abc");
    const startup: Promise<TestApp> = TestApp.start();

    await expect(startup).rejects.toThrow("PORT");
  });
});
