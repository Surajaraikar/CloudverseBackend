import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceDataOrderByWithRelationInput } from '../resource-data/resource-data-order-by-with-relation.input';
import { RecommendationOrderByRelationAggregateInput } from '../recommendation/recommendation-order-by-relation-aggregate.input';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';

@InputType()
export class RecommenderInsightOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    category?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    state?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    insightSubtype?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    severity?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    location?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    recommenderInsightCloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceDataId?: SortOrderInput;

    @Field(() => ResourceDataOrderByWithRelationInput, {nullable:true})
    resourceData?: ResourceDataOrderByWithRelationInput;

    @Field(() => RecommendationOrderByRelationAggregateInput, {nullable:true})
    recommendation?: RecommendationOrderByRelationAggregateInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByWithRelationInput, {nullable:true})
    jobInfo?: JobInfoOrderByWithRelationInput;
}
