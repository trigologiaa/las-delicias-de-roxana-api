import { z } from "zod";
import { Env } from "./env";
import { InvalidEnvironmentError } from "./invalid-environment.error";

const MIN_PORT: number = 1;
const MAX_PORT: number = 65_535;

type EnvSchema = z.ZodObject<{
  DATABASE_URL: z.ZodURL;
  PORT: z.ZodCoercedNumber;
}>;

const schema: EnvSchema = z.object({
  DATABASE_URL: z.url({
    protocol: /^postgres(?:ql)?$/u,
  }),
  PORT: z.coerce.number().int().min(MIN_PORT).max(MAX_PORT),
});

export class EnvValidator {
  public validate(source: Readonly<Record<string, string | undefined>>): Env {
    const result: z.ZodSafeParseResult<z.infer<EnvSchema>> =
      schema.safeParse(source);
    if (!result.success) {
      throw new InvalidEnvironmentError(
        result.error.issues.map(
          (issue: z.core.$ZodIssue): string =>
            `${issue.path.join(".")}: ${issue.message}`,
        ),
      );
    }
    return new Env(result.data.DATABASE_URL, result.data.PORT);
  }
}
