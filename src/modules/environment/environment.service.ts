import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere, FindOptionsOrder } from 'typeorm';
import { EnvironmentLog } from '../../entities/environment-log.entity';
import { CreateEnvironmentLogDto } from './dto/create-environment-log.dto';

@Injectable()
export class EnvironmentService {
  constructor(
    @InjectRepository(EnvironmentLog)
    private envLogRepository: Repository<EnvironmentLog>,
  ) {}

  async create(dto: CreateEnvironmentLogDto): Promise<EnvironmentLog> {
    const log = this.envLogRepository.create(dto);
    return this.envLogRepository.save(log);
  }

  async findByPet(petId: string): Promise<EnvironmentLog[]> {
    const where: FindOptionsWhere<EnvironmentLog> = { petId } as FindOptionsWhere<EnvironmentLog>;
    const order: FindOptionsOrder<EnvironmentLog> = { createdAt: 'DESC' } as FindOptionsOrder<EnvironmentLog>;
    return this.envLogRepository.find({ where, order });
  }

  async findOne(id: string): Promise<EnvironmentLog> {
    const where: FindOptionsWhere<EnvironmentLog> = { id } as FindOptionsWhere<EnvironmentLog>;
    const log = await this.envLogRepository.findOne({ where });
    if (!log) {
      throw new NotFoundException(`Environment log with ID ${id} not found`);
    }
    return log;
  }
}
