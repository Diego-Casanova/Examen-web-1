import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class UsuarioGraphQL {
  @Field(() => Int)
  id: number;

  @Field()
  nombreCompleto: string;

  @Field()
  identificacion: string;

  @Field()
  correoElectronico: string;

  @Field()
  numeroTelefonico: string;

  @Field(() => Int)
  totalFondos: number;

  @Field(() => Float)
  montoTotalFondos: number;
}

@ObjectType()
export class FondosGraphQL {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  usuarioId: number;

  @Field(() => Float)
  montoDisponible: number;

  @Field()
  montoFormateado: string;
}

@ObjectType()
export class PrestamoGraphQL {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  usuarioId: number;

  @Field(() => Float)
  capital: number;

  @Field(() => Float)
  tasa: number;

  @Field(() => Int)
  mesesPlazo: number;

  @Field(() => Float)
  pagoMensual: number;

  @Field(() => Float)
  totalIntereses: number;

  @Field(() => Float)
  montoTotal: number;

  @Field()
  descripcion: string;
}

@ObjectType()
export class ResumenFinanciero {
  @Field(() => Int)
  usuarioId: number;

  @Field()
  nombreUsuario: string;

  @Field(() => Float)
  totalFondosDisponibles: number;

  @Field(() => Float)
  totalPrestamos: number;

  @Field(() => Float)
  totalAPagar: number;

  @Field(() => Float)
  balanceNeto: number;

  @Field(() => Int)
  cantidadPrestamos: number;

  @Field()
  estadoFinanciero: string;
}
