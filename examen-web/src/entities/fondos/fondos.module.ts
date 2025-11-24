import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FondosService } from './fondos.service';
import { FondosController } from './fondos.controller';
import { Fondos } from './fondos.entity';
import { UsuarioModule } from '../usuario/usuario.module';
import { HttpService } from '../../common/http.service';

@Module({
  imports: [TypeOrmModule.forFeature([Fondos]), UsuarioModule],
  controllers: [FondosController],
  providers: [FondosService, HttpService],
})
export class FondosModule {}
