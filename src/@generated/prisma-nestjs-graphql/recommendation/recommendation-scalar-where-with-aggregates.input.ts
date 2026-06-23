import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumCloudProviderWithAggregatesFilter } from '../prisma/enum-cloud-provider-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumRecommendationPriorityNullableWithAggregatesFilter } from '../prisma/enum-recommendation-priority-nullable-with-aggregates-filter.input';
import { FloatNullableWithAggregatesFilter } from '../prisma/float-nullable-with-aggregates-filter.input';
import { EnumCurrencyUnitNullableWithAggregatesFilter } from '../prisma/enum-currency-unit-nullable-with-aggregates-filter.input';
import { EnumCloudRecommendationStateWithAggregatesFilter } from '../prisma/enum-cloud-recommendation-state-with-aggregates-filter.input';
import { EnumRecommendationStateWithAggregatesFilter } from '../prisma/enum-recommendation-state-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { EnumRecommendationTypeWithAggregatesFilter } from '../prisma/enum-recommendation-type-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class RecommendationScalarWhereWithAggregatesInput {

    @Field(() => [RecommendationScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<RecommendationScalarWhereWithAggregatesInput>;

    @Field(() => [RecommendationScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<RecommendationScalarWhereWithAggregatesInput>;

    @Field(() => [RecommendationScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<RecommendationScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    title?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    description?: StringNullableWithAggregatesFilter;

    @Field(() => EnumCloudProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumCloudProviderWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    resourceDataId?: IntNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    regionId?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    recommendationCloudId?: StringWithAggregatesFilter;

    @Field(() => EnumRecommendationPriorityNullableWithAggregatesFilter, {nullable:true})
    priority?: EnumRecommendationPriorityNullableWithAggregatesFilter;

    @Field(() => FloatNullableWithAggregatesFilter, {nullable:true})
    potentialSaving?: FloatNullableWithAggregatesFilter;

    @Field(() => EnumCurrencyUnitNullableWithAggregatesFilter, {nullable:true})
    currencyUnit?: EnumCurrencyUnitNullableWithAggregatesFilter;

    @Field(() => EnumCloudRecommendationStateWithAggregatesFilter, {nullable:true})
    cloudState?: EnumCloudRecommendationStateWithAggregatesFilter;

    @Field(() => EnumRecommendationStateWithAggregatesFilter, {nullable:true})
    state?: EnumRecommendationStateWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    location?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    action?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    category?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    reason?: StringNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    durationInSecond?: IntNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    lastRefreshTime?: DateTimeNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    displayResourceConsoleUrl?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    resourceConsoleUrl?: StringNullableWithAggregatesFilter;

    @Field(() => EnumRecommendationTypeWithAggregatesFilter, {nullable:true})
    type?: EnumRecommendationTypeWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    variant?: JsonNullableWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isDeleted?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    jobInfoId?: IntWithAggregatesFilter;
}
