import {Entity, PrimaryGeneratedColumn, Column, OneToMany} from 'typeorm';
import {ServiceEntity} from '../services/service.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  password: string;

  @OneToMany(() => ServiceEntity, (service) => service.provider)
  services: ServiceEntity[];
}
