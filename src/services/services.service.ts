import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ServiceEntity } from './service.entity';
import { UserEntity } from '../users/user.entity';
import { CreateServiceDto } from './create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(ServiceEntity)
    private servicesRepository: Repository<ServiceEntity>,
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async findAllPublic(): Promise<any[]> {
    try {
      const services = await this.servicesRepository.find({
        relations: { provider: true },
      });

      return services.map((service) => ({
        id: service.id,
        title: service.title,
        category: service.category,
        price: service.price,
        freelancerName: service.provider?.name || 'Unknown',
      }));
    } catch (error) {
      throw new InternalServerErrorException('Failed to retrieve services');
    }
  }

  async createService(
    createServiceDto: CreateServiceDto,
    providerId: number,
  ): Promise<ServiceEntity> {
    const provider = await this.usersRepository.findOne({
      where: { id: providerId },
    });

    if (!provider) {
      throw new NotFoundException('Provider not found');
    }

    const service = this.servicesRepository.create({
      ...createServiceDto,
      provider,
    });

    return this.servicesRepository.save(service);
  }
}
