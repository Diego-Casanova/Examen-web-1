import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { GraphQLRestService } from '../services/graphql-rest.service';
import {
  UsuarioGraphQL,
  FondosGraphQL,
  PrestamoGraphQL,
  ResumenFinanciero,
} from '../types/graphql.types';

@Resolver()
export class GraphQLResolver {
  constructor(private readonly restService: GraphQLRestService) {}

  // Query 1: Obtener usuarios con información transformada y agregada
  @Query(() => [UsuarioGraphQL], {
    name: 'usuariosConFondos',
    description:
      'Obtiene todos los usuarios con información de fondos agregada',
  })
  async getUsuariosConFondos(): Promise<UsuarioGraphQL[]> {
    const usuarios = await this.restService.getUsuarios();
    const fondos = await this.restService.getFondos();

    return usuarios.map((usuario) => {
      const fondosUsuario = fondos.filter(
        (f) => f.usuarioId === usuario.id,
      );
      const montoTotal = fondosUsuario.reduce(
        (sum, f) => sum + parseFloat(f.monto),
        0,
      );

      return {
        id: usuario.id,
        nombreCompleto: usuario.nombre.toUpperCase(), // Transformación
        identificacion: `CI-${usuario.numeroCedula}`, // Transformación con prefijo
        correoElectronico: usuario.email,
        numeroTelefonico: usuario.telefono,
        totalFondos: fondosUsuario.length,
        montoTotalFondos: montoTotal,
      };
    });
  }

  // Query 2: Obtener resumen financiero completo de un usuario
  @Query(() => ResumenFinanciero, {
    name: 'resumenFinanciero',
    description:
      'Obtiene un resumen financiero completo de un usuario con análisis de balance',
  })
  async getResumenFinanciero(
    @Args('usuarioId', { type: () => Int }) usuarioId: number,
  ): Promise<ResumenFinanciero> {
    const usuario = await this.restService.getUsuario(usuarioId);
    const fondos = await this.restService.getFondosByUsuario(usuarioId);
    const prestamos =
      await this.restService.getPrestamosByUsuario(usuarioId);

    const totalFondos = fondos.reduce(
      (sum, f) => sum + parseFloat(f.monto),
      0,
    );
    const totalPrestamos = prestamos.reduce(
      (sum, p) => sum + parseFloat(p.montoPrestamo),
      0,
    );
    const totalAPagar = prestamos.reduce(
      (sum, p) => sum + parseFloat(p.totalPagar),
      0,
    );
    const balanceNeto = totalFondos - totalAPagar;

    // Transformación: determinar estado financiero
    let estadoFinanciero: string;
    if (balanceNeto > 0) {
      estadoFinanciero = 'SOLVENTE';
    } else if (balanceNeto === 0) {
      estadoFinanciero = 'EQUILIBRADO';
    } else {
      estadoFinanciero = 'DÉFICIT';
    }

    return {
      usuarioId: usuario.id,
      nombreUsuario: usuario.nombre,
      totalFondosDisponibles: parseFloat(totalFondos.toFixed(2)),
      totalPrestamos: parseFloat(totalPrestamos.toFixed(2)),
      totalAPagar: parseFloat(totalAPagar.toFixed(2)),
      balanceNeto: parseFloat(balanceNeto.toFixed(2)),
      cantidadPrestamos: prestamos.length,
      estadoFinanciero,
    };
  }

  // Query 3: Obtener préstamos con análisis y datos transformados
  @Query(() => [PrestamoGraphQL], {
    name: 'prestamosAnalizados',
    description:
      'Obtiene todos los préstamos con análisis detallado y datos transformados',
  })
  async getPrestamosAnalizados(): Promise<PrestamoGraphQL[]> {
    const prestamos = await this.restService.getPrestamos();

    return prestamos.map((prestamo) => {
      // Transformación: generar descripción legible
      const descripcion = `Préstamo de $${prestamo.montoPrestamo} a ${prestamo.plazo} meses con tasa del ${prestamo.tasaInteres}%. Pago mensual: $${prestamo.cuotaMensual}`;

      return {
        id: prestamo.id,
        usuarioId: prestamo.usuarioId,
        capital: parseFloat(prestamo.montoPrestamo),
        tasa: parseFloat(prestamo.tasaInteres),
        mesesPlazo: prestamo.plazo,
        pagoMensual: parseFloat(prestamo.cuotaMensual),
        totalIntereses: parseFloat(prestamo.interesesTotales),
        montoTotal: parseFloat(prestamo.totalPagar),
        descripcion,
      };
    });
  }
}
