import { readFile } from "node:fs/promises";
import { z } from "zod";

const manifest: z.ZodObject<{ version: z.ZodString }> = z.object({
  version: z.string(),
});

export class AppVersionReader {
  private readonly packageJson: URL;

  public constructor(packageJson: URL) {
    this.packageJson = packageJson;
  }

  public async read(): Promise<string> {
    const content: unknown = JSON.parse(
      await readFile(this.packageJson, "utf8"),
    );
    return manifest.parse(content).version;
  }
}
