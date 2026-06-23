import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataUpdateWithoutRecommendationInput } from './resource-data-update-without-recommendation.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutRecommendationInput } from './resource-data-create-without-recommendation.input';

@InputType()
export class ResourceDataUpsertWithoutRecommendationInput {

    @Field(() => ResourceDataUpdateWithoutRecommendationInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutRecommendationInput)
    update!: ResourceDataUpdateWithoutRecommendationInput;

    @Field(() => ResourceDataCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRecommendationInput)
    create!: ResourceDataCreateWithoutRecommendationInput;
}
