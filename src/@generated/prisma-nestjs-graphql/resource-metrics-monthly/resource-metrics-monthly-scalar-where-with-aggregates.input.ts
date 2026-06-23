import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { HideField } from '@nestjs/graphql';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumPerformanceMetricsTypeEnumWithAggregatesFilter } from '../prisma/enum-performance-metrics-type-enum-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { FloatNullableWithAggregatesFilter } from '../prisma/float-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class ResourceMetricsMonthlyScalarWhereWithAggregatesInput {

    @Field(() => [ResourceMetricsMonthlyScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<ResourceMetricsMonthlyScalarWhereWithAggregatesInput>;

    @Field(() => [ResourceMetricsMonthlyScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<ResourceMetricsMonthlyScalarWhereWithAggregatesInput>;

    @Field(() => [ResourceMetricsMonthlyScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<ResourceMetricsMonthlyScalarWhereWithAggregatesInput>;

    @HideField()
    id?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    label?: StringNullableWithAggregatesFilter;

    @Field(() => EnumPerformanceMetricsTypeEnumWithAggregatesFilter, {nullable:true})
    type?: EnumPerformanceMetricsTypeEnumWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    cloudId?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    datetime?: DateTimeWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    avgValue?: FloatNullableWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    minValue?: FloatNullableWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    maxValue?: FloatNullableWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    totalValue?: FloatNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unit?: StringWithAggregatesFilter;

    @HideField()
    isDeleted?: BoolWithAggregatesFilter;

    @HideField()
    createdAt?: DateTimeWithAggregatesFilter;

    @HideField()
    updatedAt?: DateTimeWithAggregatesFilter;

    @HideField()
    regionId?: StringNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntWithAggregatesFilter;
}
