import { Field, Float, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class BaseClusterResourceEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name!: string

  @Field(() => String, { nullable: true })
  cloudId?: string

  @Field(() => String, { nullable: true })
  resourceState: string

  @Field(() => Date, { nullable: true })
  resourceCreatedTime: Date

  @Field(() => String, { nullable: true })
  regionId: string

  @Field(() => String, { nullable: true })
  zoneId?: string

  @Field(() => Float, { nullable: true })
  accruedCost: number

  @Field(() => Boolean)
  isDeleted!: boolean

  @Field(() => Float, { nullable: true })
  totalCost?: number

  @Field(() => Float, { nullable: true })
  cpuCost?: number

  @Field(() => Float, { nullable: true })
  ramCost?: number

  @Field(() => Boolean)
  isAgent?: boolean
}

@ObjectType()
export class BaseSubResourceEntity {
  @Field(() => Int)
  id: number

  @Field(() => String)
  name!: string

  @Field(() => String, { nullable: true })
  cloudId?: string
}
