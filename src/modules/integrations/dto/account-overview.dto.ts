import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AccountSettingOverview {
  @Field(() => Int, { nullable: true })
  totalAsset?: number

  @Field(() => [AccountSettingOverviewProvider], { nullable: true })
  providers?: AccountSettingOverviewProvider[]

  @Field(() => String, { nullable: true })
  lastUpdated?: string

  @Field(() => Int, { nullable: true })
  totalMaster?: number

  @Field(() => Int, { nullable: true })
  totalMember?: number
}

@ObjectType()
export class AccountSettingOverviewProvider {
  @Field(() => CloudProvider, { nullable: true })
  provider?: CloudProvider

  @Field(() => Int, { nullable: true })
  count?: number
}
