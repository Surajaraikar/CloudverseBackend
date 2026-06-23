import { ArgsType, Field, Int } from '@nestjs/graphql'
import { IsOptional, IsPositive, ValidateNested } from 'class-validator'
import { PaginationArgs } from '@common/graphql/pagination/pagination.args'
import { FilterDto } from '@common/dtos/filter.dto'
import { Type } from 'class-transformer'
import { FilterType } from '@common/types/filter'

@ArgsType()
export class DescribeClusterResourceDataArgs extends PaginationArgs {
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  @IsOptional()
  clusterResourcesIds?: Array<number>

  @IsOptional()
  @ValidateNested()
  @Type(() => FilterDto)
  @Field(() => FilterDto, { nullable: true })
  filter?: FilterType
}
