import { INestApplication } from "@nestjs/common";
import { OpenAPIObject, SwaggerModule } from "@nestjs/swagger";
import { OpenApiDocumentFactory } from "./openapi-document";

export class AppSetup {
  private readonly documentFactory: OpenApiDocumentFactory;

  public constructor(documentFactory: OpenApiDocumentFactory) {
    this.documentFactory = documentFactory;
  }

  public apply(app: INestApplication): void {
    app.setGlobalPrefix("v1");
    SwaggerModule.setup(
      "docs",
      app,
      (): OpenAPIObject => this.documentFactory.create(app),
    );
  }
}
