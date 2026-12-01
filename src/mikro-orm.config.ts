import process from "node:process";
import { Options } from "@mikro-orm/postgresql";
import { DotEnvFile } from "./shared/infrastructure/config/dot-env-file";
import { DatabaseOptionsFactory } from "./shared/infrastructure/database/database.options";

new DotEnvFile(".env").load();

const options: Options = new DatabaseOptionsFactory().create(
  process.env["DATABASE_URL"],
);

export default options;
