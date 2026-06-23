import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyWhereInput } from './cost-daily-where.input';

@InputType()
export class CostDailyListRelationFilter {

    @Field(() => CostDailyWhereInput, {nullable:true})
    every?: CostDailyWhereInput;

    @Field(() => CostDailyWhereInput, {nullable:true})
    some?: CostDailyWhereInput;

    @Field(() => CostDailyWhereInput, {nullable:true})
    none?: CostDailyWhereInput;
}
