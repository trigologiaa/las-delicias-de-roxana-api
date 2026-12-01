import process from "node:process";
import { MikroORM } from "@mikro-orm/core";
import { afterEach, describe, expect, it } from "vitest";
import { DatabaseOptionsFactory } from "../../../../src/shared/infrastructure/database/database.options";
import { DatabaseConnectionCheck } from "../../../../src/shared/infrastructure/database/database-connection-check";

describe("DatabaseConnectionCheck", (): void => {
  let orm: MikroORM;

  afterEach(async (): Promise<void> => {
    await orm.close();
  });

  it("fails when Postgres is unreachable", async (): Promise<void> => {
    orm = new MikroORM(
      new DatabaseOptionsFactory().create(
        "postgresql://delicias:delicias@localhost:1/missing",
      ),
    );
    const check: Promise<void> = new DatabaseConnectionCheck(
      orm,
    ).onModuleInit();

    await expect(check).rejects.toThrow("Cannot connect to the database");
  });

  it("accepts a reachable Postgres", async (): Promise<void> => {
    orm = new MikroORM(
      new DatabaseOptionsFactory().create(process.env["DATABASE_URL"]),
    );
    const check: Promise<void> = new DatabaseConnectionCheck(
      orm,
    ).onModuleInit();

    await expect(check).resolves.toBeUndefined();
  });
});
