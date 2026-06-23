import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutRecommendationInput } from './resource-data-create-without-recommendation.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutRecommendationInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRecommendationInput)
    create!: ResourceDataCreateWithoutRecommendationInput;
}
