import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeWhereInput } from './cost-monthly-by-resource-type-where.input';

@InputType()
export class CostMonthlyByResourceTypeListRelationFilter {

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    every?: CostMonthlyByResourceTypeWhereInput;

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    some?: CostMonthlyByResourceTypeWhereInput;

    @Field(() => CostMonthlyByResourceTypeWhereInput, {nullable:true})
    none?: CostMonthlyByResourceTypeWhereInput;
}
