import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
class CpuUtilization {
  @Field(() => Number, { nullable: true })
  cpuCost: number

  @Field(() => Number, { nullable: true })
  cpuUtilization: number

  @Field(() => Number, { nullable: true })
  cpuRequested: number

  @Field(() => Number, { nullable: true })
  cpuProvisioned: number
}

@ObjectType()
class MemUtilization {
  @Field(() => Number, { nullable: true })
  memCost: number

  @Field(() => Number, { nullable: true })
  memUtilization: number

  @Field(() => Number, { nullable: true })
  memRequested: number

  @Field(() => Number, { nullable: true })
  memProvisioned: number
}

@ObjectType()
export class ClusterConfigurationEntity {
  @Field(() => String, { nullable: true })
  instanceType: string

  @Field(() => String, { nullable: true })
  pricing: string

  @Field(() => Int, { nullable: true })
  qty: number

  @Field(() => Number, { nullable: true })
  cpu: number

  @Field(() => Number, { nullable: true })
  memory: number

  @Field(() => Number, { nullable: true })
  totalCost: number

  @Field(() => Number, { nullable: true })
  potentialSaving: number

  @Field(() => CpuUtilization, { nullable: true })
  cpuOverview: CpuUtilization

  @Field(() => MemUtilization, { nullable: true })
  memOverview: MemUtilization
}
