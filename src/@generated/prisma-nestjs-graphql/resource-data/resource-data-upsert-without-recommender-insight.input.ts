import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataUpdateWithoutRecommenderInsightInput } from './resource-data-update-without-recommender-insight.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutRecommenderInsightInput } from './resource-data-create-without-recommender-insight.input';

@InputType()
export class ResourceDataUpsertWithoutRecommenderInsightInput {

    @Field(() => ResourceDataUpdateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutRecommenderInsightInput)
    update!: ResourceDataUpdateWithoutRecommenderInsightInput;

    @Field(() => ResourceDataCreateWithoutRecommenderInsightInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutRecommenderInsightInput)
    create!: ResourceDataCreateWithoutRecommenderInsightInput;
}
