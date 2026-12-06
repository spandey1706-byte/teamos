import { PrismaService } from './prisma/prisma.service.js';
import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { AppService } from './app.service.js';
import { HealthResponseDto } from './common/dto/health-response.dto.js';

@ApiTags('Health')
@Controller('api/v1')
export class AppController {
  constructor(private readonly appService: AppService,
  private readonly prismaService: PrismaService,
  ) {}

  @Get('health')
  @ApiOperation({
    summary: 'Check API health',
    description: 'Returns the current health status of the TeamOS API.',
  })
  @ApiOkResponse({
    description: 'TeamOS API is healthy.',
    type: HealthResponseDto,
  })
  getHealth(): HealthResponseDto {
    return this.appService.getHealth();
  }

  @Get('database')
  async checkDatabase() {
    await this.prismaService.checkDatabaseConnection();

    return {
      status: 'connected',
      database: 'PostgreSQL',
    };
  }
}
