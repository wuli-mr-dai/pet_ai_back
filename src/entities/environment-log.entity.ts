import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Pet } from './pet.entity';

@Entity('environment_logs')
export class EnvironmentLog extends BaseEntity {
  @Column({ name: 'pet_id', type: 'varchar', length: 36 })
  petId: string;

  @ManyToOne(() => Pet, (pet) => pet.environmentLogs)
  pet: Pet;

  @Column({ name: 'temperature', type: 'decimal', precision: 5, scale: 2 })
  temperature: number;

  @Column({ name: 'humidity', type: 'decimal', precision: 5, scale: 2 })
  humidity: number;

  @Column({ name: 'uv_index', type: 'decimal', precision: 4, scale: 2, nullable: true })
  uvIndex: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  ph: number;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ type: 'json', nullable: true })
  additionalData: Record<string, unknown>;
}
