import { Response } from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { TestApp } from "./support/test-app";

describe("API documentation", (): void => {
  let app: TestApp;

  beforeAll(async (): Promise<void> => {
    app = await TestApp.start();
  });

  afterAll(async (): Promise<void> => {
    await app.close();
  });

  it("shows the OpenAPI documentation at /docs", async (): Promise<void> => {
    const page: Response = await app.get("/docs");
    const contract: Response = await app.get("/docs-json");

    expect(page.status).toBe(200);
    expect(page.type).toBe("text/html");
    expect(contract.body).toHaveProperty(["paths", "/v1/health"]);
  });

  it("describes the body returned by the health check", async (): Promise<void> => {
    const contract: Response = await app.get("/docs-json");

    expect(contract.body).toMatchObject({
      components: {
        schemas: {
          HealthResponseDto: {
            properties: {
              status: { type: "string" },
              version: { type: "string" },
            },
            required: ["status", "version"],
          },
        },
      },
    });
  });
});
