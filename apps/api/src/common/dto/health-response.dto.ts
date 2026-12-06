
import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({
    example: 'ok',
    description: 'Current health status of the API',
  })
  status!: string;

  @ApiProperty({
    example: 'TeamOS API',
    description: 'Name of the application',
  })
  application!: string;

  @ApiProperty({
    example: '1.0.0',
    description: 'Current application version',
  })
  version!: string;

  @ApiProperty({
    example: '2026-12-05T18:30:00.000Z',
    description: 'Time when the health response was generated',
  })
  timestamp!: string;
}
