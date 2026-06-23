import { ArgsType, Field, registerEnumType } from '@nestjs/graphql'
import { IsDate, IsEnum, IsOptional, IsString } from 'class-validator'

export enum ChargebackTrendGranularity {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

registerEnumType(ChargebackTrendGranularity, {
  name: 'ChargebackTrendGranularity',
})

@ArgsType()
export class ChargebackOverviewTrendInput {
  @Field(() => Date)
  @IsDate()
  from: Date

  @Field(() => Date)
  @IsDate()
  to: Date

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  provider?: string

  @Field(() => ChargebackTrendGranularity, {
    defaultValue: ChargebackTrendGranularity.MONTHLY,
  })
  @IsEnum(ChargebackTrendGranularity)
  granularity: ChargebackTrendGranularity
}
