import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRecommenderInsightInput } from './resource-data-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRecommenderInsightInput } from './resource-data-create-or-connect-without-recommender-insight.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataCreateNestedOneWithoutRecommenderInsightInput {

    @Field(() => ResourceDataCreateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutRecommenderInsightInput)
    create?: ResourceDataCreateWithoutRecommenderInsightInput;

    @Field(() => ResourceDataCreateOrConnectWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutRecommenderInsightInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;
}
