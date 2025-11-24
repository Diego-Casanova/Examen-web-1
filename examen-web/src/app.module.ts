import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './entities/usuario/usuario.module';
import { FondosModule } from './entities/fondos/fondos.module';
import { PrestamoModule } from './entities/prestamo/prestamo.module';
import { WebhookModule } from './webhook/webhook.module';
import { GraphQLApiModule } from './graphql/graphql.module';
import { Usuario } from './entities/usuario/usuario.entity';
import { Fondos } from './entities/fondos/fondos.entity';
import { Prestamo } from './entities/prestamo/prestamo.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Usuario, Fondos, Prestamo],
      synchronize: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
    }),
    UsuarioModule,
    FondosModule,
    PrestamoModule,
    WebhookModule,
    GraphQLApiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
