import { DateRange } from '@common/entities/date-range.entity'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ArgsType, Field, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { IsInt, IsOptional, IsPositive } from 'class-validator'

@ArgsType()
export class CreditAllocationDetailArg {
  @IsInt()
  @IsPositive()
  @Field(() => Int)
  id: number

  @IsOptional()
  @IsInt()
  @Field(() => Int, { nullable: true, defaultValue: 0 })
  skip?: number

  @IsOptional()
  @IsInt()
  @IsPositive()
  @Field(() => Int, { nullable: true, defaultValue: 10 })
  take?: number

  @IsOptional()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  @Field(() => [Int], { nullable: true })
  perspectiveCategoryIds?: number[]

  @Type(() => DateRange)
  @Field(() => DateRange)
  period: DateRange

  @Field(() => [CloudProvider], { nullable: true })
  @IsOptional()
  providerIds?: CloudProvider[]
}
