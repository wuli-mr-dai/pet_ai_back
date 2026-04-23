import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, FindOptionsOrder } from 'typeorm';
import { DietRecord } from '../../entities/diet-record.entity';
import { CreateDietRecordDto } from './dto/create-diet-record.dto';

@Injectable()
export class DietService {
  constructor(
    @InjectRepository(DietRecord)
    private dietRecordRepository: Repository<DietRecord>,
  ) {}

  async create(dto: CreateDietRecordDto): Promise<DietRecord> {
    const record = this.dietRecordRepository.create(dto);
    return this.dietRecordRepository.save(record);
  }

  async findByPet(petId: string): Promise<DietRecord[]> {
    const where: FindOptionsWhere<DietRecord> = { petId } as FindOptionsWhere<DietRecord>;
    const order: FindOptionsOrder<DietRecord> = { feedingDate: 'DESC' } as FindOptionsOrder<DietRecord>;
    return this.dietRecordRepository.find({ where, order });
  }

  async findOne(id: string): Promise<DietRecord> {
    const where: FindOptionsWhere<DietRecord> = { id } as FindOptionsWhere<DietRecord>;
    const record = await this.dietRecordRepository.findOne({ where });
    if (!record) {
      throw new NotFoundException(`Diet record with ID ${id} not found`);
    }
    return record;
  }
}
