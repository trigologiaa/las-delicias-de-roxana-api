import { readFile, writeFile } from "node:fs/promises";

export class OpenApiContract {
  private readonly file: string;
  private readonly content: string;

  public constructor(file: string, content: string) {
    this.file = file;
    this.content = content;
  }

  public async isUpToDate(): Promise<boolean> {
    return (await this.readCommitted()) === this.content;
  }

  public async write(): Promise<void> {
    await writeFile(this.file, this.content);
  }

  private async readCommitted(): Promise<string> {
    try {
      return await readFile(this.file, "utf8");
    } catch {
      return "";
    }
  }
}
