import process from "node:process";
import { Global, Module } from "@nestjs/common";
import { Env } from "./env";
import { EnvValidator } from "./env.validator";

@Global()
@Module({
  exports: [Env],
  providers: [
    {
      provide: Env,
      useFactory: (): Env => new EnvValidator().validate(process.env),
    },
  ],
})
export class EnvModule {}
