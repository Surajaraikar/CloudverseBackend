import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutRegionInput } from './recommendation-update-without-region.input';
import { RecommendationCreateWithoutRegionInput } from './recommendation-create-without-region.input';

@InputType()
export class RecommendationUpsertWithWhereUniqueWithoutRegionInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutRegionInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutRegionInput)
    update!: RecommendationUpdateWithoutRegionInput;

    @Field(() => RecommendationCreateWithoutRegionInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutRegionInput)
    create!: RecommendationCreateWithoutRegionInput;
}
