import { Server } from "node:http";
import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import request, { Response } from "supertest";
import { AppModule } from "../../src/app.module";
import { AppSetup } from "../../src/app-setup";
import { OpenApiDocumentFactory } from "../../src/openapi-document";

export class TestApp {
  private readonly app: INestApplication<Server>;

  private constructor(app: INestApplication<Server>) {
    this.app = app;
  }

  public static async start(): Promise<TestApp> {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    const app: INestApplication<Server> = moduleRef.createNestApplication();
    new AppSetup(new OpenApiDocumentFactory()).apply(app);
    await app.init();
    return new TestApp(app);
  }

  public async get(path: string): Promise<Response> {
    return await request(this.app.getHttpServer()).get(path);
  }

  public async close(): Promise<void> {
    await this.app.close();
  }
}
