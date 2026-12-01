import { existsSync } from "node:fs";
import process from "node:process";

export class DotEnvFile {
  private readonly path: string;

  public constructor(path: string) {
    this.path = path;
  }

  public load(): void {
    // biome-ignore lint/nursery/noSyncMethods: runs once, before anything else starts
    if (existsSync(this.path)) {
      process.loadEnvFile(this.path);
    }
  }
}
