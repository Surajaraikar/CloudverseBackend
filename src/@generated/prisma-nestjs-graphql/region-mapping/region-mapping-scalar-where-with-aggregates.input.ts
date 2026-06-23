import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCloudProviderWithAggregatesFilter } from '../prisma/enum-cloud-provider-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { HideField } from '@nestjs/graphql';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';

@InputType()
export class RegionMappingScalarWhereWithAggregatesInput {

    @Field(() => [RegionMappingScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<RegionMappingScalarWhereWithAggregatesInput>;

    @Field(() => [RegionMappingScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<RegionMappingScalarWhereWithAggregatesInput>;

    @Field(() => [RegionMappingScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<RegionMappingScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    regionId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    city?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    country?: StringWithAggregatesFilter;

    @Field(() => EnumCloudProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumCloudProviderWithAggregatesFilter;

    @HideField()
    variant?: JsonNullableWithAggregatesFilter;

    @HideField()
    createdAt?: DateTimeWithAggregatesFilter;

    @HideField()
    updatedAt?: DateTimeWithAggregatesFilter;

    @HideField()
    isDeleted?: BoolWithAggregatesFilter;
}
