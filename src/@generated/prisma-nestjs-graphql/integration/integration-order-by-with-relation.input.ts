import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { JobInfoOrderByRelationAggregateInput } from '../job-info/job-info-order-by-relation-aggregate.input';
import { StatisticDailyOrderByRelationAggregateInput } from '../statistic-daily/statistic-daily-order-by-relation-aggregate.input';

@InputType()
export class IntegrationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    userId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    orgId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    cloudIdentity?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    variant?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    credentials?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    isConnected?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isSyncHistorical?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    message?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastSyncedTime?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    integrationMethod?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    isDeleted?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    lastConnectionTriggeredAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    updatedBy?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByRelationAggregateInput, {nullable:true})
    jobInfo?: JobInfoOrderByRelationAggregateInput;

    @Field(() => StatisticDailyOrderByRelationAggregateInput, {nullable:true})
    StatisticDaily?: StatisticDailyOrderByRelationAggregateInput;
}
