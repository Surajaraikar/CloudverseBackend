import { Field, Float, Int, ObjectType, OmitType } from '@nestjs/graphql'
import { CustomResourceData } from '@modules/base/entities/custom.entity'
import { AssetDetailEntity } from '@modules/cloud-resources/entities/cloud-resource-detail.entity'

@ObjectType()
class ContainerEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name: string

  @Field(() => CustomResourceData)
  resourceData: CustomResourceData

  // TODO: returnTypeFunction update to Enum
  @Field(() => String, { nullable: true })
  type: string
}

@ObjectType()
class CustomResourceType {
  @Field(() => Int, { nullable: true })
  id: number

  @Field(() => String, { nullable: true })
  name: string

  @Field(() => String, { nullable: true })
  displayName: string
}

@ObjectType()
export class ContainerNodeIpAddress {
  @Field(() => String)
  ipAddress: string

  @Field(() => String, { nullable: true })
  type?: 'private' | 'public'

  @Field(() => String, { nullable: true })
  networkInterfaceId?: string
}

@ObjectType()
export class ClusterNodeEntity extends OmitType(AssetDetailEntity, [
  'resourceCategory',
  'utilizationChart',
]) {
  @Field(() => Float, { nullable: true })
  accruedCost: number

  @Field(() => ContainerEntity, { nullable: true })
  container: ContainerEntity

  @Field(() => Boolean, { nullable: true })
  isDeleted: boolean

  @Field(() => Int, { nullable: true })
  numberOfPods: number

  @Field(() => CustomResourceType, {
    nullable: true,
  })
  resourceType: CustomResourceType

  // TODO: returnTypeFunction update to Enum
  @Field(() => String, { nullable: true })
  instanceType: string

  @Field(() => Float, { nullable: true })
  monthToDateCost: number

  @Field(() => [ContainerNodeIpAddress], { nullable: true })
  ipAddresses: ContainerNodeIpAddress[]

  @Field(() => String, { nullable: true })
  resourceState: string
}
