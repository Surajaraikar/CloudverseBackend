import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { HideField } from '@nestjs/graphql';

@InputType()
export class ResourceMetricsMonthlyCountOrderByAggregateInput {

    @HideField()
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    type?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cloudId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    datetime?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    avgValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    minValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    maxValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    totalValue?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unit?: keyof typeof SortOrder;

    @HideField()
    isDeleted?: keyof typeof SortOrder;

    @HideField()
    createdAt?: keyof typeof SortOrder;

    @HideField()
    updatedAt?: keyof typeof SortOrder;

    @HideField()
    regionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;
}
