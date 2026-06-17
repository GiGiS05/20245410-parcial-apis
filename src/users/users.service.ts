import { Injectable, ConflictException, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}

  async onModuleInit() {
    try {
      await this.seedUser();
      console.log('Seed user created automatically.');
    } catch (e) {
      if (e instanceof ConflictException) {
        console.log('Seed user already exists.');
      }else{
        console.error('Error seeding user:', e);
      }
    }
  }

  async seedUser(): Promise<UserEntity> {
    const existingUser = await this.usersRepository.findOne({ where: { email: 'admin@example.com' } });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }
    const user = this.usersRepository.create({
      email: 'admin@example.com',
      name: 'Admin User',
      password: 'password123', // Keeping it visible for login requirements
    });
    return this.usersRepository.save(user);
  }

  async login(email: string, pass: string): Promise<{ access_token: string }> {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user || user.password !== pass) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
