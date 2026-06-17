import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Web Development', description: 'The title of the service' })
  title: string;

  @ApiProperty({ example: 'IT', description: 'The category of the service' })
  category: string;

  @ApiProperty({ example: 'Full stack web development using NestJS', description: 'Description of the service' })
  description: string;

  @ApiProperty({ example: 150.50, description: 'Price of the service' })
  price: number;
}
