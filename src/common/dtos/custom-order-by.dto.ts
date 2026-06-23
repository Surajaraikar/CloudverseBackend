import { Field, InputType } from '@nestjs/graphql'
import { IsEnum, IsOptional } from 'class-validator'
import { SortOrder } from '../../@generated/prisma-nestjs-graphql/prisma/sort-order.enum'

@InputType()
export class CustomOrderByDto {
  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  name?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  provider?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  region?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  zone?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  resourceType?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  resourceState?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  createdAt?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  resourceCreatedTime?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  accruedCost?: SortOrder

  @IsOptional()
  @IsEnum(SortOrder)
  @Field(() => SortOrder, { nullable: true })
  jobInfoIntegrationName?: SortOrder
}
