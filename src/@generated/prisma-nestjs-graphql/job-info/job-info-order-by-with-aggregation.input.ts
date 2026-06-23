import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { JobInfoCountOrderByAggregateInput } from './job-info-count-order-by-aggregate.input';
import { JobInfoAvgOrderByAggregateInput } from './job-info-avg-order-by-aggregate.input';
import { JobInfoMaxOrderByAggregateInput } from './job-info-max-order-by-aggregate.input';
import { JobInfoMinOrderByAggregateInput } from './job-info-min-order-by-aggregate.input';
import { JobInfoSumOrderByAggregateInput } from './job-info-sum-order-by-aggregate.input';

@InputType()
export class JobInfoOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    name?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    resourceTypeId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => JobInfoCountOrderByAggregateInput, {nullable:true})
    _count?: JobInfoCountOrderByAggregateInput;

    @Field(() => JobInfoAvgOrderByAggregateInput, {nullable:true})
    _avg?: JobInfoAvgOrderByAggregateInput;

    @Field(() => JobInfoMaxOrderByAggregateInput, {nullable:true})
    _max?: JobInfoMaxOrderByAggregateInput;

    @Field(() => JobInfoMinOrderByAggregateInput, {nullable:true})
    _min?: JobInfoMinOrderByAggregateInput;

    @Field(() => JobInfoSumOrderByAggregateInput, {nullable:true})
    _sum?: JobInfoSumOrderByAggregateInput;
}
