import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AppVersionReader } from "../../../../src/shared/infrastructure/health/app-version";

describe("AppVersionReader", (): void => {
  let directory: string;

  beforeEach(async (): Promise<void> => {
    directory = await mkdtemp(path.join(tmpdir(), "app-version-"));
  });

  afterEach(async (): Promise<void> => {
    await rm(directory, { recursive: true });
  });

  it("returns the version declared in the given package.json", async (): Promise<void> => {
    const file: string = path.join(directory, "package.json");
    await writeFile(file, JSON.stringify({ version: "9.8.7" }));
    const reader: AppVersionReader = new AppVersionReader(pathToFileURL(file));
    const version: string = await reader.read();

    expect(version).toBe("9.8.7");
  });
});
