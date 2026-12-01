import { Migrator } from "@mikro-orm/migrations";
import { defineConfig, Options } from "@mikro-orm/postgresql";

export class DatabaseOptionsFactory {
  public create(clientUrl: string | undefined): Options {
    return defineConfig({
      ...(clientUrl !== undefined && { clientUrl }),
      discovery: {
        warnWhenNoEntities: false,
      },
      entities: [],
      extensions: [Migrator],
      migrations: {
        path: "dist/shared/infrastructure/database/migrations",
        pathTs: "src/shared/infrastructure/database/migrations",
      },
    });
  }
}
