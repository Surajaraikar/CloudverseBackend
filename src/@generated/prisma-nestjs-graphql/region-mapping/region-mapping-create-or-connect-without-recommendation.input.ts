import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateWithoutRecommendationInput } from './region-mapping-create-without-recommendation.input';

@InputType()
export class RegionMappingCreateOrConnectWithoutRecommendationInput {

    @Field(() => RegionMappingWhereUniqueInput, {nullable:false})
    @Type(() => RegionMappingWhereUniqueInput)
    where!: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingCreateWithoutRecommendationInput, {nullable:false})
    @Type(() => RegionMappingCreateWithoutRecommendationInput)
    create!: RegionMappingCreateWithoutRecommendationInput;
}
