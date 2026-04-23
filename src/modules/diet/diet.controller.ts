import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DietService } from './diet.service';
import { CreateDietRecordDto } from './dto/create-diet-record.dto';

@ApiTags('Diet')
@ApiBearerAuth('JWT-auth')
@Controller('diet')
export class DietController {
  constructor(private readonly dietService: DietService) {}

  @Post('records')
  @ApiOperation({ summary: 'Create a diet record' })
  create(@Body() dto: CreateDietRecordDto) {
    return this.dietService.create(dto);
  }

  @Get('records/pet/:petId')
  @ApiOperation({ summary: 'Get diet records by pet' })
  findByPet(@Param('petId') petId: string) {
    return this.dietService.findByPet(petId);
  }

  @Get('records/:id')
  @ApiOperation({ summary: 'Get diet record by ID' })
  findOne(@Param('id') id: string) {
    return this.dietService.findOne(id);
  }
}
