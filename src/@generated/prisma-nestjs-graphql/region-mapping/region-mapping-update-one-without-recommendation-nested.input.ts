import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { RegionMappingCreateWithoutRecommendationInput } from './region-mapping-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { RegionMappingCreateOrConnectWithoutRecommendationInput } from './region-mapping-create-or-connect-without-recommendation.input';
import { RegionMappingUpsertWithoutRecommendationInput } from './region-mapping-upsert-without-recommendation.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { RegionMappingUpdateWithoutRecommendationInput } from './region-mapping-update-without-recommendation.input';

@InputType()
export class RegionMappingUpdateOneWithoutRecommendationNestedInput {

    @Field(() => RegionMappingCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingCreateWithoutRecommendationInput)
    create?: RegionMappingCreateWithoutRecommendationInput;

    @Field(() => RegionMappingCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: RegionMappingCreateOrConnectWithoutRecommendationInput;

    @Field(() => RegionMappingUpsertWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingUpsertWithoutRecommendationInput)
    upsert?: RegionMappingUpsertWithoutRecommendationInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    @Type(() => RegionMappingWhereUniqueInput)
    connect?: RegionMappingWhereUniqueInput;

    @Field(() => RegionMappingUpdateWithoutRecommendationInput, {nullable:true})
    @Type(() => RegionMappingUpdateWithoutRecommendationInput)
    update?: RegionMappingUpdateWithoutRecommendationInput;
}
