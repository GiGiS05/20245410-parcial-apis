import {Entity, PrimaryGeneratedColumn, Column, ManyToOne} from 'typeorm';
import {UserEntity} from '../users/user.entity';

@Entity('services')
export class ServiceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  category: string;

  @Column()
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => UserEntity, (user) => user.services)
  provider: UserEntity;
}
