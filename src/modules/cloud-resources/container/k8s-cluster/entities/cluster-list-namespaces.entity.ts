import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '../../../../../common/abstractions/paginated.abstraction'
import { ClusterNamespaceEntity } from './cluster-namespace.entity'

@ObjectType()
export class ClusterNamespacesConnection extends PaginatedAbstraction(
  ClusterNamespaceEntity,
) {}
