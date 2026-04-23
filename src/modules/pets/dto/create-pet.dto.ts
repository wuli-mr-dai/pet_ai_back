import {
  IsString,
  IsEnum,
  IsOptional,
  IsDateString,
  IsNumber,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PetCategory } from '../../../entities/pet.entity';

export class CreatePetDto {
  @ApiProperty({ description: 'Pet name' })
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({ enum: PetCategory, description: 'Pet category' })
  @IsEnum(PetCategory)
  category: PetCategory;

  @ApiProperty({ description: 'Pet species' })
  @IsString()
  @MaxLength(100)
  species: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  nickname?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  weight?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  avatar?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
