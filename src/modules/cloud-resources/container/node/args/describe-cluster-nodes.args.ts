import { ArgsType, Field, Int } from '@nestjs/graphql'
import { PaginationArgs } from '@common/graphql/pagination/pagination.args'
import { IsOptional, IsPositive, ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'
import { FilterDto } from '@common/dtos/filter.dto'
import { FilterType } from '@common/types/filter'

@ArgsType()
export class DescribeClusterNodesArgs extends PaginationArgs {
  @Field(() => [Int], { nullable: true })
  @IsPositive({ each: true })
  @IsOptional()
  containerIds?: Array<number>

  @IsOptional()
  @ValidateNested()
  @Type(() => FilterDto)
  @Field(() => FilterDto, { nullable: true })
  filter?: FilterType

  // TODO: implement the orderBy
}
