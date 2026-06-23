import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { HideField } from '@nestjs/graphql';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumPerformanceMetricsTypeEnumFilter } from '../prisma/enum-performance-metrics-type-enum-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { FloatNullableFilter } from '../prisma/float-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';

@InputType()
export class ResourceMetricsHourlyScalarWhereInput {

    @Field(() => [ResourceMetricsHourlyScalarWhereInput], {nullable:true})
    AND?: Array<ResourceMetricsHourlyScalarWhereInput>;

    @Field(() => [ResourceMetricsHourlyScalarWhereInput], {nullable:true})
    OR?: Array<ResourceMetricsHourlyScalarWhereInput>;

    @Field(() => [ResourceMetricsHourlyScalarWhereInput], {nullable:true})
    NOT?: Array<ResourceMetricsHourlyScalarWhereInput>;

    @HideField()
    id?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    label?: StringNullableFilter;

    @Field(() => EnumPerformanceMetricsTypeEnumFilter, {nullable:true})
    type?: EnumPerformanceMetricsTypeEnumFilter;

    @Field(() => StringFilter, {nullable:true})
    cloudId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    datetime?: DateTimeFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    avgValue?: FloatNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    minValue?: FloatNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    maxValue?: FloatNullableFilter;

    @Field(() => FloatNullableFilter, {nullable:true})
    totalValue?: FloatNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    unit?: StringFilter;

    @HideField()
    isDeleted?: BoolFilter;

    @HideField()
    createdAt?: DateTimeFilter;

    @HideField()
    updatedAt?: DateTimeFilter;

    @HideField()
    regionId?: StringNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    jobInfoId?: IntFilter;
}
