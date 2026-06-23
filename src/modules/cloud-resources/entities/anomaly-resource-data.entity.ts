import { Field, Float, Int, ObjectType } from '@nestjs/graphql'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

@ObjectType()
export class AnomalyResourceData {
  @Field(() => Int, { nullable: false })
  id!: number

  @Field(() => String, { nullable: true })
  name!: string | null

  @Field(() => Float, { nullable: true })
  dailyCost!: number | null

  @Field(() => Float, { nullable: true })
  costDiff!: number | null

  @Field(() => String, { nullable: true })
  costUnit!: string | null

  @Field(() => CloudProvider, { nullable: false })
  provider!: keyof typeof CloudProvider

  @Field(() => String, { nullable: false })
  account!: string

  @Field(() => String, { nullable: false })
  cloudId!: string

  @Field(() => Boolean, { nullable: false, defaultValue: false })
  isDeleted!: boolean

  @Field(() => String, { nullable: false })
  resourceType!: string

  @Field(() => ResourceDataState, { nullable: false, defaultValue: 'UNKNOWN' })
  resourceState!: keyof typeof ResourceDataState

  // want to hide from response
  date?: Date
}
