import {
  IsString,
  IsUUID,
  IsDateString,
  IsNumber,
  IsOptional,
  IsArray,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateHealthRecordDto {
  @ApiProperty()
  @IsUUID()
  petId: string;

  @ApiProperty()
  @IsString()
  @MaxLength(20)
  status: string;

  @ApiProperty()
  @IsDateString()
  recordDate: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  symptoms?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  diagnosis?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  treatment?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  weight?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  temperature?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsDateString()
  nextCheckDate?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
