import { CreditDiscountType } from '@common/enums/credit-discount.enum'
import { PerspectiveDiscountConfigType } from '@common/enums/perspective-discount-config-type.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { IsOptional } from 'class-validator'

@InputType()
export class CreditAllocationOrderBy {
  @Field(() => String, { nullable: false })
  field: string

  @Field(() => String, { nullable: false })
  direction: string
}

@ArgsType()
export class CreditAllocationArg {
  @Field(() => Date, { nullable: false })
  date: Date

  @IsOptional()
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @Field(() => [CloudProvider], { nullable: true })
  provider?: CloudProvider[]

  @IsOptional()
  @Field(() => [CreditDiscountType], { nullable: true })
  type?: CreditDiscountType[]

  @IsOptional()
  @Field(() => [PerspectiveDiscountConfigType], { nullable: true })
  configType?: PerspectiveDiscountConfigType[]

  @IsOptional()
  @Field(() => Int, { nullable: true })
  skip?: number

  @IsOptional()
  @Field(() => Int, { nullable: true })
  take?: number

  @IsOptional()
  @Field(() => [CreditAllocationOrderBy], { nullable: true })
  orderBy?: CreditAllocationOrderBy[]
}
