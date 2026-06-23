import { Field, ObjectType } from '@nestjs/graphql'
import {
  BaseClusterResourceEntity,
  BaseSubResourceEntity,
} from './base-cluster-resource.entity'

@ObjectType()
export class ClusterNamespaceEntity extends BaseClusterResourceEntity {
  @Field(() => BaseSubResourceEntity)
  cluster!: BaseSubResourceEntity

  @Field(() => [BaseSubResourceEntity])
  nodes!: [BaseSubResourceEntity]

  @Field(() => [BaseSubResourceEntity])
  pods?: [BaseSubResourceEntity]
}
