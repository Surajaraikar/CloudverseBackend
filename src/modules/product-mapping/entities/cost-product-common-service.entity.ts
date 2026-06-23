import { CurrencyUnit } from '@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { Field, Float, ObjectType } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@ObjectType()
export class CostProductCommonServiceItemEntity {
  @Field(() => CurrencyUnit, { nullable: true })
  currencyUnit?: CurrencyUnit

  @IsOptional()
  @Field(() => Float, { nullable: true })
  total?: number
}

@ObjectType()
export class CostProductCommonServiceEntity {
  @Field(() => CostProductCommonServiceItemEntity, {
    nullable: true,
  })
  totalOfCurrent?: CostProductCommonServiceItemEntity

  @Field(() => CostProductCommonServiceItemEntity, {
    nullable: true,
  })
  totalOfLastMonth?: CostProductCommonServiceItemEntity
}
