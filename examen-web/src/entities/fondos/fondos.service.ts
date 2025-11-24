import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fondos } from './fondos.entity';
import { CreateFondosDto } from './dto/create-fondos.dto';
import { UpdateFondosDto } from './dto/update-fondos.dto';
import { UsuarioService } from '../usuario/usuario.service';
import { HttpService } from '../../common/http.service';

@Injectable()
export class FondosService {
  constructor(
    @InjectRepository(Fondos)
    private fondosRepository: Repository<Fondos>,
    private readonly usuarioService: UsuarioService,
    private httpService: HttpService,
  ) {}

  async create(createFondosDto: CreateFondosDto): Promise<Fondos | null> {
    const usuario = await this.usuarioService.findOne(
      createFondosDto.usuarioId,
    );
    if (!usuario) {
      return null;
    }
    const fondo = this.fondosRepository.create(createFondosDto);
    const saved = await this.fondosRepository.save(fondo);

    // Llamar al webhook
    await this.httpService.post('http://localhost:3000/webhook/notificaciones', {
      id: saved.id,
      operacion: 'CREATE',
      entidad: 'fondos',
      datos: saved,
    });

    return saved;
  }

  async findAll(): Promise<Fondos[]> {
    return await this.fondosRepository.find();
  }

  async findOne(id: number): Promise<Fondos | null> {
    return await this.fondosRepository.findOne({ where: { id } });
  }

  async findByUsuarioId(usuarioId: number): Promise<Fondos[]> {
    return await this.fondosRepository.find({ where: { usuarioId } });
  }

  async update(
    id: number,
    updateFondosDto: UpdateFondosDto,
  ): Promise<Fondos | null> {
    await this.fondosRepository.update(id, updateFondosDto);
    const updated = await this.findOne(id);

    if (updated) {
      // Llamar al webhook
      await this.httpService.post(
        'http://localhost:3000/webhook/notificaciones',
        {
          id: updated.id,
          operacion: 'UPDATE',
          entidad: 'fondos',
          datos: updated,
        },
      );
    }

    return updated;
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.fondosRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
