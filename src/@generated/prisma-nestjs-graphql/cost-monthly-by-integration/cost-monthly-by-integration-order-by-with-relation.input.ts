import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';
import { SortOrderInput } from '../prisma/sort-order.input';

@InputType()
export class CostMonthlyByIntegrationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    integrationName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    provider?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    jobInfoId?: keyof typeof SortOrder;

    @Field(() => JobInfoOrderByWithRelationInput, {nullable:true})
    jobInfo?: JobInfoOrderByWithRelationInput;

    @Field(() => SortOrder, {nullable:true})
    date?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    amount?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    amountInUsd?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    currencyUnit?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;
}
