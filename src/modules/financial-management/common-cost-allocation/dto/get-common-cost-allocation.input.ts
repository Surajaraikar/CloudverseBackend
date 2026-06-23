import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { InputType, Field } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@InputType()
export class GetCommonCostAllocationInput {
  @Field(() => Number)
  commonServiceId: number

  // Month selection
  @Field(() => Date, {
    description: 'Month selection',
  })
  date: Date

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providerIds?: CloudProvider[]
}
