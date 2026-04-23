import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity';
import { User } from './user.entity';
import { HealthRecord } from './health-record.entity';
import { DietRecord } from './diet-record.entity';
import { EnvironmentLog } from './environment-log.entity';

export enum PetCategory {
  REPTILE = '爬行类',
  AMPHIBIAN = '两栖类',
  SMALL_MAMMAL = '小型哺乳类',
  BIRD = '鸟类',
  ARTHROPOD = '节肢动物',
  AQUATIC = '水族类',
  OTHER = '其他',
}

@Entity('pets')
export class Pet extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'enum', enum: PetCategory })
  category: PetCategory;

  @Column({ type: 'varchar', length: 100 })
  species: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  nickname: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  gender: string;

  @Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate: Date;

  @Column({ type: 'decimal', precision: 8, scale: 2, nullable: true })
  weight: number;

  @Column({ type: 'text', nullable: true })
  avatar: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, unknown>;

  @ManyToOne(() => User, (user) => user.pets)
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  @Column({ name: 'owner_id', type: 'varchar', length: 36 })
  ownerId: string;

  @OneToMany(() => HealthRecord, (record) => record.pet)
  healthRecords: HealthRecord[];

  @OneToMany(() => DietRecord, (record) => record.pet)
  dietRecords: DietRecord[];

  @OneToMany(() => EnvironmentLog, (log) => log.pet)
  environmentLogs: EnvironmentLog[];
}
