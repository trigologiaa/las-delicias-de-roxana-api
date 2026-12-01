import { Module } from "@nestjs/common";
import { AppVersionReader } from "./app-version";
import { HealthController } from "./health.controller";

const PACKAGE_JSON: URL = new URL("../../../../package.json", import.meta.url);

@Module({
  controllers: [HealthController],
  providers: [
    {
      provide: AppVersionReader,
      useFactory: (): AppVersionReader => new AppVersionReader(PACKAGE_JSON),
    },
  ],
})
export class HealthModule {}
