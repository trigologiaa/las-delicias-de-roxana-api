import { MikroORM } from "@mikro-orm/core";
import { Injectable, OnModuleInit } from "@nestjs/common";
import { DatabaseUnreachableError } from "./database-unreachable.error";

@Injectable()
export class DatabaseConnectionCheck implements OnModuleInit {
  private readonly orm: MikroORM;

  public constructor(orm: MikroORM) {
    this.orm = orm;
  }

  public async onModuleInit(): Promise<void> {
    try {
      await this.orm.connect();
      await this.orm.em.getConnection().execute("SELECT 1");
    } catch (error: unknown) {
      throw new DatabaseUnreachableError("Cannot connect to the database", {
        cause: error,
      });
    }
  }
}
