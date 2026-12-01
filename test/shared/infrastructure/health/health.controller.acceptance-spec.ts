import { readFile } from "node:fs/promises";
import { Response } from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";
import { TestApp } from "../../../support/test-app";

describe("GET /v1/health", (): void => {
  let app: TestApp;

  beforeAll(async (): Promise<void> => {
    app = await TestApp.start();
  });

  afterAll(async (): Promise<void> => {
    await app.close();
  });

  it("reports that the API is up", async (): Promise<void> => {
    const response: Response = await app.get("/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: "ok" });
  });

  it("reports the version declared in package.json", async (): Promise<void> => {
    const manifest: { version: string } = z
      .object({ version: z.string() })
      .parse(JSON.parse(await readFile("package.json", "utf8")));
    const response: Response = await app.get("/v1/health");

    expect(response.body).toStrictEqual({
      status: "ok",
      version: manifest.version,
    });
  });
});
