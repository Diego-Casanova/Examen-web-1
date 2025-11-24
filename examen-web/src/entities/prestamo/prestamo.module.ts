import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrestamoService } from './prestamo.service';
import { PrestamoController } from './prestamo.controller';
import { Prestamo } from './prestamo.entity';
import { UsuarioModule } from '../usuario/usuario.module';
import { HttpService } from '../../common/http.service';

@Module({
  imports: [TypeOrmModule.forFeature([Prestamo]), UsuarioModule],
  controllers: [PrestamoController],
  providers: [PrestamoService, HttpService],
})
export class PrestamoModule {}
