import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCloudProviderWithAggregatesFilter } from '../prisma/enum-cloud-provider-with-aggregates-filter.input';
import { EnumIntegrationStatusWithAggregatesFilter } from '../prisma/enum-integration-status-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { EnumIntegrationMethodWithAggregatesFilter } from '../prisma/enum-integration-method-with-aggregates-filter.input';
import { IntNullableWithAggregatesFilter } from '../prisma/int-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class IntegrationScalarWhereWithAggregatesInput {

    @Field(() => [IntegrationScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<IntegrationScalarWhereWithAggregatesInput>;

    @Field(() => [IntegrationScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<IntegrationScalarWhereWithAggregatesInput>;

    @Field(() => [IntegrationScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<IntegrationScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    orgId?: IntWithAggregatesFilter;

    @Field(() => EnumCloudProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumCloudProviderWithAggregatesFilter;

    @Field(() => EnumIntegrationStatusWithAggregatesFilter, {nullable:true})
    status?: EnumIntegrationStatusWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    cloudIdentity?: StringNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    variant?: JsonNullableWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    credentials?: JsonNullableWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isConnected?: BoolWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isSyncHistorical?: BoolWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    message?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    lastSyncedTime?: DateTimeNullableWithAggregatesFilter;

    @Field(() => EnumIntegrationMethodWithAggregatesFilter, {nullable:true})
    integrationMethod?: EnumIntegrationMethodWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    isDeleted?: BoolWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    lastConnectionTriggeredAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => IntNullableWithAggregatesFilter, {nullable:true})
    updatedBy?: IntNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
