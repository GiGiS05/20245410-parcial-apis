import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;
  let repo: any;
  let jwt: any;

  beforeEach(async () => {
    repo = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };
    jwt = {
      signAsync: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: repo,
        },
        {
          provide: JwtService,
          useValue: jwt,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('seedUser', () => {
    it('should create the first user successfully (Happy Path)', async () => {
      repo.findOne.mockResolvedValue(null);
      repo.create.mockReturnValue({ id: 1, email: 'admin@example.com', name: 'Admin User', password: 'password123' });
      repo.save.mockResolvedValue({ id: 1, email: 'admin@example.com', name: 'Admin User', password: 'password123' });

      const result = await service.seedUser();
      expect(result.email).toBe('admin@example.com');
      expect(repo.save).toHaveBeenCalled();
    });

    it('should throw ConflictException if user already exists (Sad Path)', async () => {
      repo.findOne.mockResolvedValue({ id: 1 });
      await expect(service.seedUser()).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('should return access token for valid credentials (Happy Path)', async () => {
      repo.findOne.mockResolvedValue({ id: 1, email: 'admin@example.com', password: 'password123' });
      jwt.signAsync.mockResolvedValue('test-token');

      const result = await service.login('admin@example.com', 'password123');
      expect(result).toEqual({ access_token: 'test-token' });
    });

    it('should throw UnauthorizedException for invalid credentials (Sad Path)', async () => {
      repo.findOne.mockResolvedValue(null);
      await expect(service.login('admin@example.com', 'wrongpassword')).rejects.toThrow(UnauthorizedException);
    });
  });
});
