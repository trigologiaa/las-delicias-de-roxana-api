import { ApiProperty } from "@nestjs/swagger";

export class HealthResponseDto {
  @ApiProperty({ example: "ok" })
  public readonly status: string;

  @ApiProperty({ example: "0.1.0" })
  public readonly version: string;

  public constructor(status: string, version: string) {
    this.status = status;
    this.version = version;
  }
}
