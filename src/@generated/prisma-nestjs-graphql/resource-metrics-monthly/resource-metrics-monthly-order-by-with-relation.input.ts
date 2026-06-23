import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';
import { SortOrderInput } from '../prisma/sort-order.input';
import { RegionMappingOrderByWithRelationInput } from '../region-mapping/region-mapping-order-by-with-relation.input';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';

@InputType()
export class ResourceMetricsMonthlyOrderByWithRelationInput {

    @HideField()
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    label?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    datetime?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    avgValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    minValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    maxValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    totalValue?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    unit?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    regionId?: SortOrderInput;

    @Field(() => RegionMappingOrderByWithRelationInput, {nullable:true})
    region?: RegionMappingOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByWithRelationInput, {nullable:true})
    jobInfo?: JobInfoOrderByWithRelationInput;
}
