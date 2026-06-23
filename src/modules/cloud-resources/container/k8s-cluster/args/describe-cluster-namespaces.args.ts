import { ArgsType, Field, InputType, Int } from '@nestjs/graphql'
import { PaginationArgs } from '@common/graphql/pagination/pagination.args'
import {
  IsEnum,
  IsOptional,
  IsPositive,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { Type } from 'class-transformer'

@InputType()
export class DescribeNamespacesFilterDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  @Field(() => String, { nullable: true })
  search?: string

  @IsOptional()
  @IsEnum(CloudProvider, { each: true })
  @Field(() => [CloudProvider], { nullable: true })
  provider?: CloudProvider[]

  @IsOptional()
  @IsEnum(ResourceDataState, { each: true })
  @Field(() => [ResourceDataState], { nullable: true })
  resourceState?: ResourceDataState[]
}

export type DescribeNamespacesFilterType = {
  search?: string
  provider?: CloudProvider[]
  resourceState?: ResourceDataState[]
}

@ArgsType()
export class DescribeClusterNamespacesArgs extends PaginationArgs {
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  @IsOptional()
  containerIds?: Array<number>

  @IsOptional()
  @ValidateNested()
  @Type(() => DescribeNamespacesFilterDto)
  @Field(() => DescribeNamespacesFilterDto, { nullable: true })
  filter?: DescribeNamespacesFilterType
}
