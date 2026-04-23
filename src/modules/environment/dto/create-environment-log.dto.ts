import { IsUUID, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEnvironmentLogDto {
  @ApiProperty()
  @IsUUID()
  petId: string;

  @ApiProperty()
  @IsNumber()
  temperature: number;

  @ApiProperty()
  @IsNumber()
  humidity: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  uvIndex?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  ph?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
