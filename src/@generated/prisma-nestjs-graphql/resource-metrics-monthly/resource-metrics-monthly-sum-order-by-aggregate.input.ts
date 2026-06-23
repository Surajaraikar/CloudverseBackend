import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ResourceMetricsMonthlySumOrderByAggregateInput {

    @HideField()
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    avgValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    minValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    maxValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    totalValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;
}
