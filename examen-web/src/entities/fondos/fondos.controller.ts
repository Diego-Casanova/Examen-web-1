import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FondosService } from './fondos.service';
import { CreateFondosDto } from './dto/create-fondos.dto';
import { UpdateFondosDto } from './dto/update-fondos.dto';

@Controller('fondos')
export class FondosController {
  constructor(private readonly fondosService: FondosService) {}

  @Post()
  create(@Body() createFondosDto: CreateFondosDto) {
    return this.fondosService.create(createFondosDto);
  }

  @Get()
  findAll() {
    return this.fondosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fondosService.findOne(+id);
  }

  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: string) {
    return this.fondosService.findByUsuarioId(+usuarioId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFondosDto: UpdateFondosDto) {
    return this.fondosService.update(+id, updateFondosDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fondosService.remove(+id);
  }
}
