import { ContainerType } from '@common/enums/container.enum'
import { AssetDetailInterface } from '@common/interfaces/asset-detail.interface'
import { Field, Int, ObjectType } from '@nestjs/graphql'
import GraphQLJSON, { GraphQLJSONObject } from 'graphql-type-json'

@ObjectType()
class K8sEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string
}
@ObjectType()
class Container extends K8sEntity {
  @Field(() => String, { nullable: true })
  type?: string

  @Field(() => GraphQLJSON, { nullable: true })
  resourceData?: any | null
}

@ObjectType()
class ContainerNameSpace extends K8sEntity {}

@ObjectType()
class ContainerPod extends K8sEntity {}

@ObjectType()
class ContainerPV extends K8sEntity {}

@ObjectType()
export class PersistentVolumeClaimDetailEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => Container, { nullable: true })
  container?: Container

  @Field(() => ContainerPod, { nullable: true })
  containerPod?: ContainerPod

  @Field(() => ContainerNameSpace, { nullable: true })
  containerNamespace?: ContainerNameSpace

  @Field(() => ContainerPV, { nullable: true })
  containerPV?: ContainerPV

  @Field(() => String)
  cloudId: string

  @Field(() => String)
  capacity: string

  @Field(() => String)
  resourceState: string

  @Field(() => String, { nullable: true })
  storageClass?: string

  @Field(() => String)
  reclaimPolicy: string

  @Field(() => String)
  accessModes: string

  @Field(() => Date, { nullable: true })
  resourceCreatedTime: Date

  assetType: ContainerType

  @Field(() => Number, { nullable: true })
  accruedCost: number

  @Field(() => String)
  provider: string

  @Field(() => [String], {
    nullable: true,
    description: 'Tags of asset on cloud',
  })
  tags?: string[]

  @Field(() => [GraphQLJSONObject], { nullable: true })
  details: AssetDetailInterface[]
}
