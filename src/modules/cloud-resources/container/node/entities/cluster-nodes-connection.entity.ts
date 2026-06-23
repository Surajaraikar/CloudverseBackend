import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ClusterNodeEntity } from './cluster-node.entity'

@ObjectType()
export class ClusterNodesConnection extends PaginatedAbstraction(
  ClusterNodeEntity,
) {}
