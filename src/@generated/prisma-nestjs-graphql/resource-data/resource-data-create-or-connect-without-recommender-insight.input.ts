import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutRecommenderInsightInput } from './resource-data-create-without-recommender-insight.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutRecommenderInsightInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRecommenderInsightInput)
    create!: ResourceDataCreateWithoutRecommenderInsightInput;
}
