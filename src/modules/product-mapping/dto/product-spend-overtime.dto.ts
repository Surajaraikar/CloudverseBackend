import { IsOptional, IsNotEmpty, IsInt, Min } from 'class-validator'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { PerspectiveType } from '@prisma/client'
import { Time } from '@utils'
import { CostGranularityEnum } from '@common/enums/cost-groupby.enum'

const currentMtd = Time.getCurrentMtd()

@ArgsType()
export class ProductSpendOverTimeDto {
  @Field(() => CostGranularityEnum, {
    defaultValue: CostGranularityEnum.DAILY,
  })
  frequency: CostGranularityEnum

  @Field(() => [Int], { nullable: true })
  @IsOptional()
  productIds?: number[]

  @Field(() => PerspectiveType, {
    nullable: true,
    defaultValue: PerspectiveType.PRODUCT,
  })
  perspectiveType: PerspectiveType

  @Field(() => Date, { defaultValue: currentMtd.from })
  @IsNotEmpty()
  fromDate: Date

  @Field(() => Date, { defaultValue: currentMtd.to })
  @IsNotEmpty()
  toDate: Date

  @Field(() => Int, { defaultValue: 5 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  numberOfNodes: number
}
