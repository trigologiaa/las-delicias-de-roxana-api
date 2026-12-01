import { MikroORM } from "@mikro-orm/core";
import { DatabaseOptionsFactory } from "../../src/shared/infrastructure/database/database.options";
import "./env.setup";
import process from "node:process";

export default async function createTestDatabase(): Promise<void> {
  const orm: MikroORM = new MikroORM(
    new DatabaseOptionsFactory().create(process.env["DATABASE_URL"]),
  );
  await orm.schema.ensureDatabase();
  await orm.close();
}
