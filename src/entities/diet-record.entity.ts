import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Pet } from './pet.entity';

@Entity('diet_records')
export class DietRecord extends BaseEntity {
  @Column({ name: 'pet_id', type: 'varchar', length: 36 })
  petId: string;

  @ManyToOne(() => Pet, (pet) => pet.dietRecords)
  pet: Pet;

  @Column({ type: 'varchar', length: 100 })
  foodName: string;

  @Column({ type: 'decimal', precision: 8, scale: 2 })
  quantity: number;

  @Column({ type: 'varchar', length: 20 })
  unit: string;

  @Column({ type: 'varchar', length: 20 })
  feedingTime: string;

  @Column({ name: 'feeding_date', type: 'date' })
  feedingDate: Date;

  @Column({ name: 'is_supplement', type: 'boolean', default: false })
  isSupplement: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'json', nullable: true })
  nutritionInfo: Record<string, number>;
}
