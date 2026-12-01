import { Module } from "@nestjs/common";
import { EnvModule } from "./shared/infrastructure/config/env.module";
import { DatabaseModule } from "./shared/infrastructure/database/database.module";
import { HealthModule } from "./shared/infrastructure/health/health.module";

@Module({
  imports: [DatabaseModule, EnvModule, HealthModule],
})
export class AppModule {}
