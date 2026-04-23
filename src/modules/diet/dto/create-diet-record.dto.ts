import {
  IsString,
  IsUUID,
  IsDateString,
  IsNumber,
  IsOptional,
  IsBoolean,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDietRecordDto {
  @ApiProperty()
  @IsUUID()
  petId: string;

  @ApiProperty()
  @IsString()
  @MaxLength(100)
  foodName: string;

  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty()
  @IsString()
  @MaxLength(20)
  unit: string;

  @ApiProperty()
  @IsString()
  @MaxLength(20)
  feedingTime: string;

  @ApiProperty()
  @IsDateString()
  feedingDate: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isSupplement?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
