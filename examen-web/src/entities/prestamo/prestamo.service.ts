import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prestamo } from './prestamo.entity';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { UsuarioService } from '../usuario/usuario.service';
import { HttpService } from '../../common/http.service';

@Injectable()
export class PrestamoService {
  constructor(
    @InjectRepository(Prestamo)
    private prestamoRepository: Repository<Prestamo>,
    private readonly usuarioService: UsuarioService,
    private httpService: HttpService,
  ) {}

  private calcularPrestamo(
    montoPrestamo: number,
    tasaInteres: number,
    plazo: number,
  ): {
    cuotaMensual: number;
    interesesTotales: number;
    totalPagar: number;
  } {
    // Convertir tasa anual a mensual
    const tasaMensual = tasaInteres / 100 / 12;

    // Calcular cuota mensual usando la fórmula de amortización francesa
    const cuotaMensual =
      (montoPrestamo * tasaMensual * Math.pow(1 + tasaMensual, plazo)) /
      (Math.pow(1 + tasaMensual, plazo) - 1);

    // Calcular total a pagar
    const totalPagar = cuotaMensual * plazo;

    // Calcular intereses totales
    const interesesTotales = totalPagar - montoPrestamo;

    return {
      cuotaMensual: parseFloat(cuotaMensual.toFixed(2)),
      interesesTotales: parseFloat(interesesTotales.toFixed(2)),
      totalPagar: parseFloat(totalPagar.toFixed(2)),
    };
  }

  async create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo | null> {
    const usuario = await this.usuarioService.findOne(
      createPrestamoDto.usuarioId,
    );
    if (!usuario) {
      return null;
    }

    const { cuotaMensual, interesesTotales, totalPagar } =
      this.calcularPrestamo(
        createPrestamoDto.montoPrestamo,
        createPrestamoDto.tasaInteres,
        createPrestamoDto.plazo,
      );

    const prestamo = this.prestamoRepository.create({
      ...createPrestamoDto,
      cuotaMensual,
      interesesTotales,
      totalPagar,
    });

    const saved = await this.prestamoRepository.save(prestamo);

    // Llamar al webhook
    await this.httpService.post('http://localhost:3000/webhook/notificaciones', {
      id: saved.id,
      operacion: 'CREATE',
      entidad: 'prestamo',
      datos: saved,
    });

    return saved;
  }

  async findAll(): Promise<Prestamo[]> {
    return await this.prestamoRepository.find();
  }

  async findOne(id: number): Promise<Prestamo | null> {
    return await this.prestamoRepository.findOne({ where: { id } });
  }

  async findByUsuarioId(usuarioId: number): Promise<Prestamo[]> {
    return await this.prestamoRepository.find({ where: { usuarioId } });
  }

  async update(
    id: number,
    updatePrestamoDto: UpdatePrestamoDto,
  ): Promise<Prestamo | null> {
    const prestamo = await this.findOne(id);
    if (!prestamo) {
      return null;
    }

    // Si se actualizan los datos base, recalcular
    if (
      updatePrestamoDto.montoPrestamo ||
      updatePrestamoDto.tasaInteres ||
      updatePrestamoDto.plazo
    ) {
      const montoPrestamo =
        updatePrestamoDto.montoPrestamo ?? prestamo.montoPrestamo;
      const tasaInteres =
        updatePrestamoDto.tasaInteres ?? prestamo.tasaInteres;
      const plazo = updatePrestamoDto.plazo ?? prestamo.plazo;

      const { cuotaMensual, interesesTotales, totalPagar } =
        this.calcularPrestamo(montoPrestamo, tasaInteres, plazo);

      await this.prestamoRepository.update(id, {
        montoPrestamo,
        tasaInteres,
        plazo,
        cuotaMensual,
        interesesTotales,
        totalPagar,
      });
    }

    const updated = await this.findOne(id);

    if (updated) {
      // Llamar al webhook
      await this.httpService.post(
        'http://localhost:3000/webhook/notificaciones',
        {
          id: updated.id,
          operacion: 'UPDATE',
          entidad: 'prestamo',
          datos: updated,
        },
      );
    }

    return updated;
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.prestamoRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
