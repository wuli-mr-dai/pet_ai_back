import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { CreateHealthRecordDto } from './dto/create-health-record.dto';

@ApiTags('Health')
@ApiBearerAuth('JWT-auth')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Post('records')
  @ApiOperation({ summary: 'Create a health record' })
  create(@Body() dto: CreateHealthRecordDto) {
    return this.healthService.create(dto.petId, dto);
  }

  @Get('records/pet/:petId')
  @ApiOperation({ summary: 'Get health records by pet' })
  findByPet(@Param('petId') petId: string) {
    return this.healthService.findByPet(petId);
  }

  @Get('records/:id')
  @ApiOperation({ summary: 'Get health record by ID' })
  findOne(@Param('id') id: string) {
    return this.healthService.findOne(id);
  }
}
