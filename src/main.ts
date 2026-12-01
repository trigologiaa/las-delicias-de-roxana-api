import { INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { AppSetup } from "./app-setup";
import { OpenApiDocumentFactory } from "./openapi-document";
import { DotEnvFile } from "./shared/infrastructure/config/dot-env-file";
import { Env } from "./shared/infrastructure/config/env";

new DotEnvFile(".env").load();

const app: INestApplication = await NestFactory.create(AppModule);
new AppSetup(new OpenApiDocumentFactory()).apply(app);
app.enableShutdownHooks();
await app.listen(app.get(Env).port);
