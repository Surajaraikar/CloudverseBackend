import { Field, ObjectType } from '@nestjs/graphql'
import {
  BaseClusterResourceEntity,
  BaseSubResourceEntity,
} from './base-cluster-resource.entity'

@ObjectType()
export class ClusterPodEntity extends BaseClusterResourceEntity {
  @Field(() => BaseSubResourceEntity)
  cluster!: BaseSubResourceEntity

  @Field(() => BaseSubResourceEntity)
  node!: BaseSubResourceEntity

  @Field(() => Boolean, { nullable: true })
  isScheduled?: boolean
}
