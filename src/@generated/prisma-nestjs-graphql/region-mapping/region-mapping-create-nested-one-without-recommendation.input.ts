import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutRecommendationInput } from './region-mapping-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutRecommendationInput } from './region-mapping-create-or-connect-without-recommendation.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';

@InputType()
export class RegionMappingCreateNestedOneWithoutRecommendationInput {

    @Field(() => RegionMappingCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutRecommendationInput)
    create?: RegionMappingCreateWithoutRecommendationInput;

    @Field(() => RegionMappingCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutRecommendationInput;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;
}
