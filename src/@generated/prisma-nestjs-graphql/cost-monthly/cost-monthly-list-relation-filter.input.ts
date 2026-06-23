import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyWhereInput } from './cost-monthly-where.input';

@InputType()
export class CostMonthlyListRelationFilter {

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    every?: CostMonthlyWhereInput;

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    some?: CostMonthlyWhereInput;

    @Field(() => CostMonthlyWhereInput, {nullable:true})
    none?: CostMonthlyWhereInput;
}
