import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

// export enum MarkerType {
//   UBS = 'UBS',
//   POPULAR_PHARMACY = 'POPULAR_PHARMACY',
//   PRIVATE_PHARMACY = 'PRIVATE_PHARMACY',
//   HOSPITAL = 'HOSPITAL',
//   LAB = 'LAB',
// }

@Entity('marker')
export class Marker {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Index()
  @Column('decimal', { precision: 10, scale: 6 })
  latitude: number;

  @Index()
  @Column('decimal', { precision: 10, scale: 6 })
  longitude: number;

  // Polymorphic relation (ex.: UBS, PharmacyPopular, etc.)
  @Column({ nullable: true })
  entityId?: string;

  @Column({ nullable: true })
  entityType?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  iconUrl?: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  lastUpdatedAt: Date;
}
