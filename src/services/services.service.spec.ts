import { Test, TestingModule } from '@nestjs/testing';
import { ServicesService } from './services.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ServiceEntity } from './service.entity';
import { UserEntity } from '../users/user.entity';
import { NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';

describe('ServicesService', () => {
  let service: ServicesService;
  let serviceRepo: any;
  let userRepo: any;

  beforeEach(async () => {
    serviceRepo = {
      find: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };
    userRepo = {
      findOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ServicesService,
        {
          provide: getRepositoryToken(ServiceEntity),
          useValue: serviceRepo,
        },
        {
          provide: getRepositoryToken(UserEntity),
          useValue: userRepo,
        },
      ],
    }).compile();

    service = module.get<ServicesService>(ServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAllPublic', () => {
    it('should return formatted public services (Happy Path)', async () => {
      serviceRepo.find.mockResolvedValue([
        {
          id: 1,
          title: 'Test Service',
          category: 'IT',
          price: 100,
          provider: { name: 'Admin User' }
        }
      ]);

      const result = await service.findAllPublic();
      expect(result).toEqual([
        {
          id: 1,
          title: 'Test Service',
          category: 'IT',
          price: 100,
          freelancerName: 'Admin User'
        }
      ]);
      expect(serviceRepo.find).toHaveBeenCalledWith({ relations: { provider: true } });
    });

    it('should throw InternalServerErrorException if database query fails (Sad Path)', async () => {
      serviceRepo.find.mockRejectedValue(new Error('DB Error'));
      await expect(service.findAllPublic()).rejects.toThrow(InternalServerErrorException);
    });
  });

  describe('createService', () => {
    it('should create a service successfully (Happy Path)', async () => {
      userRepo.findOne.mockResolvedValue({ id: 1, name: 'Admin User' });
      const dto = { title: 'New Service', category: 'IT', description: 'Desc', price: 50 };
      serviceRepo.create.mockReturnValue({ id: 1, ...dto, provider: { id: 1 } });
      serviceRepo.save.mockResolvedValue({ id: 1, ...dto, provider: { id: 1 } });

      const result = await service.createService(dto, 1);
      expect(result.id).toBe(1);
      expect(result.title).toBe('New Service');
    });

    it('should throw NotFoundException if provider does not exist (Sad Path)', async () => {
      userRepo.findOne.mockResolvedValue(null);
      const dto = { title: 'New Service', category: 'IT', description: 'Desc', price: 50 };
      await expect(service.createService(dto, 99)).rejects.toThrow(NotFoundException);
    });
  });
});
