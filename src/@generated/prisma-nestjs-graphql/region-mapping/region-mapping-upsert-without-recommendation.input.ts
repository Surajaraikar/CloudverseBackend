import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingUpdateWithoutRecommendationInput } from './region-mapping-update-without-recommendation.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutRecommendationInput } from './region-mapping-create-without-recommendation.input';

@InputType()
export class RegionMappingUpsertWithoutRecommendationInput {

    @Field(() => RegionMappingUpdateWithoutRecommendationInput, {nullable:false})
    @Type(() => RegionMappingUpdateWithoutRecommendationInput)
    update!: RegionMappingUpdateWithoutRecommendationInput;

    @Field(() => RegionMappingCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutRecommendationInput)
    create!: RegionMappingCreateWithoutRecommendationInput;
}
