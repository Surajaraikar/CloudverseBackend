import { ObjectType } from '@nestjs/graphql'
import { PaginatedAbstraction } from '../../../../../common/abstractions/paginated.abstraction'
import { ClusterPodEntity } from './cluster-pod.entity'

@ObjectType()
export class ClusterPodsConnection extends PaginatedAbstraction(
  ClusterPodEntity,
) {}
