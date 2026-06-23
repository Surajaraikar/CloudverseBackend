import { ObjectType } from '@nestjs/graphql'
import { Integration } from '../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { PaginatedAbstraction } from '../../../common/abstractions/paginated.abstraction'

@ObjectType()
export class PaginatedIntegration extends PaginatedAbstraction(Integration) {}
