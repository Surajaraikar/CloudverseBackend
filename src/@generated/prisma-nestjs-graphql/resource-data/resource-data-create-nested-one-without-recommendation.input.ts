import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRecommendationInput } from './resource-data-create-without-recommendation.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRecommendationInput } from './resource-data-create-or-connect-without-recommendation.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataCreateNestedOneWithoutRecommendationInput {

    @Field(() => ResourceDataCreateWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutRecommendationInput)
    create?: ResourceDataCreateWithoutRecommendationInput;

    @Field(() => ResourceDataCreateOrConnectWithoutRecommendationInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRecommendationInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutRecommendationInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;
}
