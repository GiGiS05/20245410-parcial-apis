import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './create-service.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('services')
@ApiBearerAuth()
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  // POST /services -> Solo usuarios autenticados
  @UseGuards(AuthGuard('jwt'))
  @ApiOperation({ summary: 'Create a new service' })
  @Post()
  async create(@Body() createServiceDto: CreateServiceDto, @Request() req) {
    // El ownerId (providerId) se obtiene directamente desde el token JWT (req.user.id)
    return this.servicesService.createService(createServiceDto, req.user.id);
  }
}
