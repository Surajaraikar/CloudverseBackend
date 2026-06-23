import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { ResourceDataRelationFilter } from '../resource-data/resource-data-relation-filter.input';
import { RecommendationListRelationFilter } from '../recommendation/recommendation-list-relation-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { JobInfoRelationFilter } from '../job-info/job-info-relation-filter.input';

@InputType()
export class RecommenderInsightWhereInput {

    @Field(() => [RecommenderInsightWhereInput], {nullable:true})
    AND?: Array<RecommenderInsightWhereInput>;

    @Field(() => [RecommenderInsightWhereInput], {nullable:true})
    OR?: Array<RecommenderInsightWhereInput>;

    @Field(() => [RecommenderInsightWhereInput], {nullable:true})
    NOT?: Array<RecommenderInsightWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    name?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    description?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    category?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    state?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    insightSubtype?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    severity?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    location?: StringNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    variant?: JsonNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    recommenderInsightCloudId?: StringFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    resourceDataId?: IntNullableFilter;

    @Field(() => ResourceDataRelationFilter, {nullable:true})
    resourceData?: ResourceDataRelationFilter;

    @Field(() => RecommendationListRelationFilter, {nullable:true})
    recommendation?: RecommendationListRelationFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => IntFilter, {nullable:true})
    jobInfoId?: IntFilter;

    @Field(() => JobInfoRelationFilter, {nullable:true})
    jobInfo?: JobInfoRelationFilter;
}
