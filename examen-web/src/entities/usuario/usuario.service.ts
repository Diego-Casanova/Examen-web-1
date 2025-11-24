import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { HttpService } from '../../common/http.service';

@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepository: Repository<Usuario>,
    private httpService: HttpService,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    const usuario = this.usuarioRepository.create(createUsuarioDto);
    const saved = await this.usuarioRepository.save(usuario);

    // Llamar al webhook
    await this.httpService.post('http://localhost:3000/webhook/notificaciones', {
      id: saved.id,
      operacion: 'CREATE',
      entidad: 'usuario',
      datos: saved,
    });

    return saved;
  }

  async findAll(): Promise<Usuario[]> {
    return await this.usuarioRepository.find();
  }

  async findOne(id: number): Promise<Usuario | null> {
    return await this.usuarioRepository.findOne({ where: { id } });
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario | null> {
    await this.usuarioRepository.update(id, updateUsuarioDto);
    const updated = await this.findOne(id);

    if (updated) {
      // Llamar al webhook
      await this.httpService.post(
        'http://localhost:3000/webhook/notificaciones',
        {
          id: updated.id,
          operacion: 'UPDATE',
          entidad: 'usuario',
          datos: updated,
        },
      );
    }

    return updated;
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.usuarioRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
