import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, FindOptionsOrder } from 'typeorm';
import { HealthRecord } from '../../entities/health-record.entity';
import { CreateHealthRecordDto } from './dto/create-health-record.dto';

@Injectable()
export class HealthService {
  constructor(
    @InjectRepository(HealthRecord)
    private healthRecordRepository: Repository<HealthRecord>,
  ) {}

  async create(petId: string, dto: CreateHealthRecordDto): Promise<HealthRecord> {
    const record = this.healthRecordRepository.create({ ...dto, petId });
    return this.healthRecordRepository.save(record);
  }

  async findByPet(petId: string): Promise<HealthRecord[]> {
    const where: FindOptionsWhere<HealthRecord> = { petId } as FindOptionsWhere<HealthRecord>;
    const order: FindOptionsOrder<HealthRecord> = { recordDate: 'DESC' } as FindOptionsOrder<HealthRecord>;
    return this.healthRecordRepository.find({ where, order });
  }

  async findOne(id: string): Promise<HealthRecord> {
    const where: FindOptionsWhere<HealthRecord> = { id } as FindOptionsWhere<HealthRecord>;
    const record = await this.healthRecordRepository.findOne({ where });
    if (!record) {
      throw new NotFoundException(`Health record with ID ${id} not found`);
    }
    return record;
  }
}
