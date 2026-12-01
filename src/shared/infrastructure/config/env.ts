export class Env {
  public readonly databaseUrl: string;
  public readonly port: number;

  public constructor(databaseUrl: string, port: number) {
    this.databaseUrl = databaseUrl;
    this.port = port;
  }
}
