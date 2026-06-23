import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationCreateWithoutRegionInput } from './recommendation-create-without-region.input';

@InputType()
export class RecommendationCreateOrConnectWithoutRegionInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationCreateWithoutRegionInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutRegionInput)
    create!: RecommendationCreateWithoutRegionInput;
}
