import { MikroOrmModule } from "@mikro-orm/nestjs";
import { Options, PostgreSqlDriver } from "@mikro-orm/postgresql";
import { Module } from "@nestjs/common";
import { Env } from "../config/env";
import { DatabaseOptionsFactory } from "./database.options";
import { DatabaseConnectionCheck } from "./database-connection-check";

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      driver: PostgreSqlDriver,
      inject: [Env],
      useFactory: (env: Env): Options =>
        new DatabaseOptionsFactory().create(env.databaseUrl),
    }),
  ],
  providers: [DatabaseConnectionCheck],
})
export class DatabaseModule {}
