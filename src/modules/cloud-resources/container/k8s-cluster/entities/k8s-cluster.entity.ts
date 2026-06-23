import { Field, Float, Int, ObjectType, OmitType } from '@nestjs/graphql'
import { AssetDetailEntity } from '@modules/cloud-resources/entities/cloud-resource-detail.entity'
import { CustomJobInfo } from '@modules/base/entities/custom.entity'
import { ClusterConfigurationEntity } from './cluster-configurations.entity'

@ObjectType()
class OverviewNodes {
  @Field(() => Int, { nullable: true })
  onDemand: number

  @Field(() => Int, { nullable: true })
  spot: number

  @Field(() => Int, { nullable: true })
  reserved: number
}

@ObjectType()
export class K8sClusterEntity extends OmitType(AssetDetailEntity, [
  'resourceCategory',
  'utilizationChart',
  'resourceType',
]) {
  @Field(() => Float, { nullable: true })
  accruedCost: number

  @Field(() => Float, { nullable: true })
  monthToDateCost: number

  @Field(() => Int, { nullable: true })
  resourceDataId: number

  @Field(() => Boolean, { nullable: true })
  autoScaling: boolean

  @Field(() => Boolean, { nullable: true })
  autopilot: boolean

  // TODO:
  @Field(() => [ClusterConfigurationEntity], { nullable: true })
  configurations: ClusterConfigurationEntity[]

  @Field(() => CustomJobInfo, { nullable: true })
  jobInfo: CustomJobInfo

  @Field(() => OverviewNodes, { nullable: true })
  overviewNodes: OverviewNodes

  @Field(() => Float, { nullable: true })
  potentialSavings: number
}
