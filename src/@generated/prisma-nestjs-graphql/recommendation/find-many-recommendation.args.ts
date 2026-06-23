import { Field } from '@nestjs/graphql'
import { ArgsType } from '@nestjs/graphql'
import { RecommendationWhereInput } from './recommendation-where.input'
import { Type } from 'class-transformer'
import { RecommendationOrderByWithRelationInput } from './recommendation-order-by-with-relation.input'
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input'
import { Int } from '@nestjs/graphql'
import { RecommendationScalarFieldEnum } from './recommendation-scalar-field.enum'
import { PaginationConstant } from '@common/constants/pagination.constant'

@ArgsType()
export class FindManyRecommendationArgs {
  @Field(() => RecommendationWhereInput, { nullable: true })
  @Type(() => RecommendationWhereInput)
  where?: RecommendationWhereInput

  @Field(() => [RecommendationOrderByWithRelationInput], { nullable: true })
  orderBy?: Array<RecommendationOrderByWithRelationInput>

  @Field(() => RecommendationWhereUniqueInput, { nullable: true })
  cursor?: RecommendationWhereUniqueInput

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_TAKE,
  })
  take?: number

  @Field(() => Int, {
    nullable: true,
    defaultValue: PaginationConstant.DEFAULT_SKIP,
  })
  skip?: number

  @Field(() => [RecommendationScalarFieldEnum], { nullable: true })
  distinct?: Array<keyof typeof RecommendationScalarFieldEnum>
}
