import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCloudProviderFilter } from '../prisma/enum-cloud-provider-filter.input';
import { EnumIntegrationStatusFilter } from '../prisma/enum-integration-status-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { EnumIntegrationMethodFilter } from '../prisma/enum-integration-method-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { JobInfoListRelationFilter } from '../job-info/job-info-list-relation-filter.input';
import { StatisticDailyListRelationFilter } from '../statistic-daily/statistic-daily-list-relation-filter.input';

@InputType()
export class IntegrationWhereInput {

    @Field(() => [IntegrationWhereInput], {nullable:true})
    AND?: Array<IntegrationWhereInput>;

    @Field(() => [IntegrationWhereInput], {nullable:true})
    OR?: Array<IntegrationWhereInput>;

    @Field(() => [IntegrationWhereInput], {nullable:true})
    NOT?: Array<IntegrationWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    orgId?: IntFilter;

    @Field(() => EnumCloudProviderFilter, {nullable:true})
    provider?: EnumCloudProviderFilter;

    @Field(() => EnumIntegrationStatusFilter, {nullable:true})
    status?: EnumIntegrationStatusFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    cloudIdentity?: StringNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    variant?: JsonNullableFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    credentials?: JsonNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    isConnected?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    isSyncHistorical?: BoolFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    message?: StringNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastSyncedTime?: DateTimeNullableFilter;

    @Field(() => EnumIntegrationMethodFilter, {nullable:true})
    integrationMethod?: EnumIntegrationMethodFilter;

    @Field(() => BoolFilter, {nullable:true})
    isDeleted?: BoolFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastConnectionTriggeredAt?: DateTimeNullableFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    updatedBy?: IntNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => JobInfoListRelationFilter, {nullable:true})
    jobInfo?: JobInfoListRelationFilter;

    @Field(() => StatisticDailyListRelationFilter, {nullable:true})
    StatisticDaily?: StatisticDailyListRelationFilter;
}
