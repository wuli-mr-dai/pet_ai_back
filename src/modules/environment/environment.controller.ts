import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { EnvironmentService } from './environment.service';
import { CreateEnvironmentLogDto } from './dto/create-environment-log.dto';

@ApiTags('Environment')
@ApiBearerAuth('JWT-auth')
@Controller('environment')
export class EnvironmentController {
  constructor(private readonly environmentService: EnvironmentService) {}

  @Post('logs')
  @ApiOperation({ summary: 'Create an environment log' })
  create(@Body() dto: CreateEnvironmentLogDto) {
    return this.environmentService.create(dto);
  }

  @Get('logs/pet/:petId')
  @ApiOperation({ summary: 'Get environment logs by pet' })
  findByPet(@Param('petId') petId: string) {
    return this.environmentService.findByPet(petId);
  }

  @Get('logs/:id')
  @ApiOperation({ summary: 'Get environment log by ID' })
  findOne(@Param('id') id: string) {
    return this.environmentService.findOne(id);
  }
}
