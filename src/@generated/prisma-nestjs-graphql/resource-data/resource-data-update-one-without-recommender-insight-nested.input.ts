import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutRecommenderInsightInput } from './resource-data-create-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutRecommenderInsightInput } from './resource-data-create-or-connect-without-recommender-insight.input';
import { ResourceDataUpsertWithoutRecommenderInsightInput } from './resource-data-upsert-without-recommender-insight.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithoutRecommenderInsightInput } from './resource-data-update-without-recommender-insight.input';

@InputType()
export class ResourceDataUpdateOneWithoutRecommenderInsightNestedInput {

    @Field(() => ResourceDataCreateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataCreateWithoutRecommenderInsightInput)
    create?: ResourceDataCreateWithoutRecommenderInsightInput;

    @Field(() => ResourceDataCreateOrConnectWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutRecommenderInsightInput)
    connectOrCreate?: ResourceDataCreateOrConnectWithoutRecommenderInsightInput;

    @Field(() => ResourceDataUpsertWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataUpsertWithoutRecommenderInsightInput)
    upsert?: ResourceDataUpsertWithoutRecommenderInsightInput;

    @Field(() => Boolean, {nullable:true})
    disconnect?: boolean;

    @Field(() => Boolean, {nullable:true})
    delete?: boolean;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutRecommenderInsightInput, {nullable:true})
    @Type(() => ResourceDataUpdateWithoutRecommenderInsightInput)
    update?: ResourceDataUpdateWithoutRecommenderInsightInput;
}
