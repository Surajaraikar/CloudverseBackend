import { PaginatedAbstraction } from '@common/abstractions/paginated.abstraction'
import { ClusterResourceDataEntity } from '@modules/cloud-resources/container/k8s-cluster/entities/cluster-resource-data.entity'
import { ObjectType } from '@nestjs/graphql'

@ObjectType()
export class ClusterConnection extends PaginatedAbstraction(
  ClusterResourceDataEntity,
) {}
