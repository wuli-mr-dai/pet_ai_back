import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PetsService } from './pets.service';
import { CreatePetDto } from './dto/create-pet.dto';
import { UpdatePetDto } from './dto/update-pet.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../entities/user.entity';

@ApiTags('Pets')
@ApiBearerAuth('JWT-auth')
@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Post()
  @ApiOperation({ summary: 'Add a new exotic pet' })
  create(@CurrentUser() user: User, @Body() createPetDto: CreatePetDto) {
    return this.petsService.create(user.id, createPetDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all pets for current user' })
  findAll(@CurrentUser() user: User) {
    return this.petsService.findAllByOwner(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get pet details' })
  findOne(@Param('id') id: string, @CurrentUser() user: User) {
    return this.petsService.findOne(id, user.id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update pet information' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() updatePetDto: UpdatePetDto,
  ) {
    return this.petsService.update(id, user.id, updatePetDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove a pet' })
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.petsService.remove(id, user.id);
  }
}
