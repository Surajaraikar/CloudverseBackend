import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CustomJobInfo } from '@modules/base/entities/custom.entity'

@ObjectType()
class ContainerNodeResourceDataCountOutputTypeEntity {
  @Field(() => Int, { nullable: true })
  containerNode: number | null
}

@ObjectType()
class ContainerResourceDataCountOutputTypeEntity {
  @Field(() => ContainerNodeResourceDataCountOutputTypeEntity, {
    nullable: true,
  })
  _count: ContainerNodeResourceDataCountOutputTypeEntity
}

@ObjectType()
export class ClusterResourceDataEntity {
  @Field(() => Int)
  id!: number

  @Field(() => String)
  cloudId!: string

  @Field(() => String, { nullable: true })
  resourceState: string

  @Field(() => Date, { nullable: true })
  resourceCreatedTime: Date

  @Field(() => String, { nullable: true })
  regionId: string

  @Field(() => String)
  name!: string

  @Field(() => String, { nullable: true })
  zoneId?: string

  @Field(() => Float, { nullable: true })
  accruedCost: number

  @Field(() => Boolean)
  isDeleted!: boolean

  @Field(() => CustomJobInfo, { nullable: true })
  jobInfo: CustomJobInfo

  @Field(() => ContainerResourceDataCountOutputTypeEntity, { nullable: true })
  container: ContainerResourceDataCountOutputTypeEntity

  @Field(() => Float, { nullable: true })
  monthToDateCost: number
}
