import { Field, InputType } from '@nestjs/graphql'
import { SortOrder } from '../../../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

@InputType()
export class CostOrderByDto {
  @Field(() => SortOrder, { nullable: true, defaultValue: SortOrder.desc })
  amountInUsd?: keyof typeof SortOrder
}
