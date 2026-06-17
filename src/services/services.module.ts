import { Module } from '@nestjs/common';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { PublicController } from './public.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiceEntity } from './service.entity';
import { UserEntity } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ServiceEntity, UserEntity])],
  controllers: [ServicesController, PublicController],
  providers: [ServicesService],
  exports: [TypeOrmModule],
})
export class ServicesModule {}
