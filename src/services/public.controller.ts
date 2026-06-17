import { Controller, Get } from '@nestjs/common';
import { ServicesService } from '../services/services.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @ApiOperation({ summary: 'Get all public services' })
  @Get('services')
  async findAll() {
    return this.servicesService.findAllPublic();
  }
}
