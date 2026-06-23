import { IsOptional } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'

@ArgsType()
export class SyncDataCurDto {
  @Field(() => Int)
  orgId: number

  @Field(() => [DataCur])
  data: DataCur[]
}

export class DataCur {
  @Field(() => String)
  resourceId: string

  @Field(() => String)
  service: string

  @Field(() => String)
  regionId: string

  @Field(() => String)
  cloudIdentity: string

  @Field(() => Number)
  @IsOptional()
  usageQuantity: number

  @Field(() => String)
  @IsOptional()
  usageUnit: string

  @Field(() => Number)
  unblendedCost: number

  @Field(() => Number)
  amountInUSD: number

  @Field(() => String)
  @IsOptional()
  billingEntity: string

  @Field(() => String)
  @IsOptional()
  chargeType: string

  @Field(() => String)
  date: string

  @Field(() => [CurTag])
  @IsOptional()
  tags: CurTag[]
}

export class CurTag {
  @Field(() => String)
  key: string

  @Field(() => String)
  value: string
}
