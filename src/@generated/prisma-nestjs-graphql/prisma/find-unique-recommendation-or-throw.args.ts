import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from '../recommendation/recommendation-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueRecommendationOrThrowArgs {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;
}
