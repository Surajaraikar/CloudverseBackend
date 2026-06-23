import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutRegionInput } from './recommendation-update-without-region.input';

@InputType()
export class RecommendationUpdateWithWhereUniqueWithoutRegionInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutRegionInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutRegionInput)
    data!: RecommendationUpdateWithoutRegionInput;
}
