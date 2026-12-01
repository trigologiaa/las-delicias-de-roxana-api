export class InvalidEnvironmentError extends Error {
  public override readonly name: string = "InvalidEnvironmentError";

  public constructor(problems: readonly string[]) {
    super(`Invalid environment: ${problems.join("; ")}`);
  }
}
