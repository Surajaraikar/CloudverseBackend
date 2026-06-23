import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRecommendationInput } from './resource-data-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRecommendationInput } from './resource-data-create-or-connect-without-recommendation.input';
import { ResourceDataUpsertWithoutRecommendationInput } from './resource-data-upsert-without-recommendation.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithoutRecommendationInput } from './resource-data-update-without-recommendation.input';

@InputType()
export class ResourceDataUpdateOneWithoutRecommendationNestedInput {

    @Field(() => ResourceDataCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutRecommendationInput)
    create?: ResourceDataCreateWithoutRecommendationInput;

    @Field(() => ResourceDataCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutRecommendationInput;

    @Field(() => ResourceDataUpsertWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataUpsertWithoutRecommendationInput)
    upsert?: ResourceDataUpsertWithoutRecommendationInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataUpdateWithoutRecommendationInput)
    update?: ResourceDataUpdateWithoutRecommendationInput;
}
