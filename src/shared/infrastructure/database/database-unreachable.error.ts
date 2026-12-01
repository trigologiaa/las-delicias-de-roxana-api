export class DatabaseUnreachableError extends Error {
  public override readonly name: string = "DatabaseUnreachableError";

  public constructor(message: string, options: ErrorOptions) {
    super(message, options);
  }
}
