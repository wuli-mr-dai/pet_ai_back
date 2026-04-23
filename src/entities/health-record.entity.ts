import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Pet } from './pet.entity';

@Entity('health_records')
export class HealthRecord extends BaseEntity {
  @Column({ name: 'pet_id', type: 'varchar', length: 36 })
  petId: string;

  @ManyToOne(() => Pet, (pet) => pet.healthRecords)
  pet: Pet;

  @Column({ type: 'varchar', length: 20 })
  status: string;

  @Column({ name: 'record_date', type: 'date' })
  recordDate: Date;

  @Column({ type: 'text', nullable: true })
  symptoms: string;

  @Column({ type: 'text', nullable: true })
  diagnosis: string;

  @Column({ type: 'text', nullable: true })
  treatment: string;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  weight: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  temperature: number;

  @Column({ type: 'json', nullable: true })
  attachments: { url: string; type: string }[];

  @Column({ name: 'next_check_date', type: 'date', nullable: true })
  nextCheckDate: Date;

  @Column({ type: 'text', nullable: true })
  notes: string;
}
