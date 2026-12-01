import process from "node:process";
import { INestApplication, Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { AppSetup } from "./app-setup";
import { OpenApiContract } from "./openapi-contract";
import { OpenApiDocumentFactory } from "./openapi-document";

const FILE: string = "openapi.json";
const logger: Logger = new Logger("OpenAPI");
const documentFactory: OpenApiDocumentFactory = new OpenApiDocumentFactory();
// eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment -- Nest types its options as a class, but expects a literal
const app: INestApplication = await NestFactory.create(AppModule, {
  preview: true,
  logger: ["error"],
});
new AppSetup(documentFactory).apply(app);
const contract: OpenApiContract = new OpenApiContract(
  FILE,
  `${JSON.stringify(documentFactory.create(app), undefined, 2)}\n`,
);

await app.close();

if (!process.argv.includes("--check")) {
  await contract.write();
} else if (!(await contract.isUpToDate())) {
  logger.error(`${FILE} is out of date. Run: pnpm openapi:generate`);
  process.exitCode = 1;
}
