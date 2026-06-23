import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RecommendationWhereUniqueInput } from './recommendation-where-unique.input';
import { Type } from 'class-transformer';
import { RecommendationCreateWithoutResourceDataInput } from './recommendation-create-without-resource-data.input';

@InputType()
export class RecommendationCreateOrConnectWithoutResourceDataInput {

    @Field(() => RecommendationWhereUniqueInput, {nullable:false})
    @Type(() => RecommendationWhereUniqueInput)
    where!: RecommendationWhereUniqueInput;

    @Field(() => RecommendationCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => RecommendationCreateWithoutResourceDataInput)
    create!: RecommendationCreateWithoutResourceDataInput;
}
