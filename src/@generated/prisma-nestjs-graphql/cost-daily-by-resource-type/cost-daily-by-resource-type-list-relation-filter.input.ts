import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByResourceTypeWhereInput } from './cost-daily-by-resource-type-where.input';

@InputType()
export class CostDailyByResourceTypeListRelationFilter {

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    every?: CostDailyByResourceTypeWhereInput;

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    some?: CostDailyByResourceTypeWhereInput;

    @Field(() => CostDailyByResourceTypeWhereInput, {nullable:true})
    none?: CostDailyByResourceTypeWhereInput;
}
