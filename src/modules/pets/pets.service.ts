import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Pet } from '../../entities/pet.entity';
import { CreatePetDto } from './dto/create-pet.dto';
import { UpdatePetDto } from './dto/update-pet.dto';

@Injectable()
export class PetsService {
  constructor(
    @InjectRepository(Pet)
    private petRepository: Repository<Pet>,
  ) {}

  async create(ownerId: string, createPetDto: CreatePetDto): Promise<Pet> {
    const pet = this.petRepository.create({ ...createPetDto, ownerId });
    return this.petRepository.save(pet);
  }

  async findAllByOwner(ownerId: string): Promise<Pet[]> {
    const where: FindOptionsWhere<Pet> = { ownerId } as FindOptionsWhere<Pet>;
    return this.petRepository.find({ where });
  }

  async findOne(id: string, ownerId?: string): Promise<Pet> {
    const where: FindOptionsWhere<Pet> = { id } as FindOptionsWhere<Pet>;
    const pet = await this.petRepository.findOne({ where });
    if (!pet) {
      throw new NotFoundException(`Pet with ID ${id} not found`);
    }
    if (ownerId && pet.ownerId !== ownerId) {
      throw new ForbiddenException('You do not have access to this pet');
    }
    return pet;
  }

  async update(id: string, ownerId: string, updatePetDto: UpdatePetDto): Promise<Pet> {
    const pet = await this.findOne(id, ownerId);
    Object.assign(pet, updatePetDto);
    return this.petRepository.save(pet);
  }

  async remove(id: string, ownerId: string): Promise<void> {
    const pet = await this.findOne(id, ownerId);
    await this.petRepository.remove(pet);
  }
}
