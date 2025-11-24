import { Module } from '@nestjs/common';
import { GraphQLResolver } from './resolvers/graphql.resolver';
import { GraphQLRestService } from './services/graphql-rest.service';

@Module({
  providers: [GraphQLResolver, GraphQLRestService],
  exports: [GraphQLRestService],
})
export class GraphQLApiModule {}
