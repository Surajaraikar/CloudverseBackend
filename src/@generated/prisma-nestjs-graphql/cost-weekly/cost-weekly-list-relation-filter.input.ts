import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyWhereInput } from './cost-weekly-where.input';

@InputType()
export class CostWeeklyListRelationFilter {

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    every?: CostWeeklyWhereInput;

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    some?: CostWeeklyWhereInput;

    @Field(() => CostWeeklyWhereInput, {nullable:true})
    none?: CostWeeklyWhereInput;
}
