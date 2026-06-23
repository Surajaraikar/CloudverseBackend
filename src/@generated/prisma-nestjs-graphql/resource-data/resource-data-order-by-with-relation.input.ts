import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';
import { RegionMappingOrderByWithRelationInput } from '../region-mapping/region-mapping-order-by-with-relation.input';
import { TagMappingOrderByRelationAggregateInput } from '../tag-mapping/tag-mapping-order-by-relation-aggregate.input';
import { ProductMappingOrderByRelationAggregateInput } from '../product-mapping/product-mapping-order-by-relation-aggregate.input';
import { RecommendationOrderByRelationAggregateInput } from '../recommendation/recommendation-order-by-relation-aggregate.input';
import { RecommenderInsightOrderByRelationAggregateInput } from '../recommender-insight/recommender-insight-order-by-relation-aggregate.input';

@InputType()
export class ResourceDataOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByWithRelationInput, {nullable:true})
    jobInfo?: JobInfoOrderByWithRelationInput;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    resourceState?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    resourceCreatedTime?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    regionId?: SortOrderInput;

    @Field(() => RegionMappingOrderByWithRelationInput, {nullable:true})
    region?: RegionMappingOrderByWithRelationInput;

    @Field(() => SortOrderInput, {nullable:true})
    zoneId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    createdBy?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    updatedBy?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => TagMappingOrderByRelationAggregateInput, {nullable:true})
    tagMapping?: TagMappingOrderByRelationAggregateInput;

    @Field(() => SortOrderInput, {nullable:true})
    accruedCost?: SortOrderInput;

    @Field(() => ProductMappingOrderByRelationAggregateInput, {nullable:true})
    productMapping?: ProductMappingOrderByRelationAggregateInput;

    @Field(() => RecommendationOrderByRelationAggregateInput, {nullable:true})
    recommendation?: RecommendationOrderByRelationAggregateInput;

    @Field(() => RecommenderInsightOrderByRelationAggregateInput, {nullable:true})
    recommenderInsight?: RecommenderInsightOrderByRelationAggregateInput;
}
