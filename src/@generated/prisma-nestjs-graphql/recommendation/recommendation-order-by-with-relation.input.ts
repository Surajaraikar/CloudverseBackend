import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { ResourceDataOrderByWithRelationInput } from '../resource-data/resource-data-order-by-with-relation.input';
import { RegionMappingOrderByWithRelationInput } from '../region-mapping/region-mapping-order-by-with-relation.input';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';
import { RecommenderInsightOrderByRelationAggregateInput } from '../recommender-insight/recommender-insight-order-by-relation-aggregate.input';

@InputType()
export class RecommendationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    title?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceDataId?: SortOrderInput;

    @Field(() => ResourceDataOrderByWithRelationInput, {nullable:true})
    resourceData?: ResourceDataOrderByWithRelationInput;

    @Field(() => SortOrderInput, {nullable:true})
    regionId?: SortOrderInput;

    @Field(() => RegionMappingOrderByWithRelationInput, {nullable:true})
    region?: RegionMappingOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    recommendationCloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    priority?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    potentialSaving?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currencyUnit?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    cloudState?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    state?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    location?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    action?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    category?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    durationInSecond?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastRefreshTime?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    displayResourceConsoleUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    resourceConsoleUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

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

    @Field(() => RecommenderInsightOrderByRelationAggregateInput, {nullable:true})
    recommenderInsight?: RecommenderInsightOrderByRelationAggregateInput;
}
