import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationUpdateWithoutResourceDataInput } from './recommendation-update-without-resource-data.input';
import { RecommendationCreateWithoutResourceDataInput } from './recommendation-create-without-resource-data.input';

@InputType()
export class RecommendationUpsertWithWhereUniqueWithoutResourceDataInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommendationUpdateWithoutResourceDataInput)
    update!: RecommendationUpdateWithoutResourceDataInput;

    @Field(() => RecommendationCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutResourceDataInput)
    create!: RecommendationCreateWithoutResourceDataInput;
}
