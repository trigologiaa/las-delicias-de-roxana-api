import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { AppVersionReader } from "./app-version";
import { HealthResponseDto } from "./health-response.dto";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  private readonly versionReader: AppVersionReader;

  public constructor(versionReader: AppVersionReader) {
    this.versionReader = versionReader;
  }

  @Get()
  @ApiOperation({ summary: "Report that the API is up" })
  @ApiOkResponse({ type: HealthResponseDto })
  public async check(): Promise<HealthResponseDto> {
    const version: string = await this.versionReader.read();
    return new HealthResponseDto("ok", version);
  }
}
