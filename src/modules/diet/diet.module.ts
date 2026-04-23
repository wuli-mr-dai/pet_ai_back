import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DietRecord } from '../../entities/diet-record.entity';
import { DietController } from './diet.controller';
import { DietService } from './diet.service';

@Module({
  imports: [TypeOrmModule.forFeature([DietRecord])],
  controllers: [DietController],
  providers: [DietService],
  exports: [DietService],
})
export class DietModule {}
