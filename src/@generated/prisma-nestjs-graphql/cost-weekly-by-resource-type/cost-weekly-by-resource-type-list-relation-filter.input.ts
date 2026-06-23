import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeWhereInput } from './cost-weekly-by-resource-type-where.input';

@InputType()
export class CostWeeklyByResourceTypeListRelationFilter {

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    every?: CostWeeklyByResourceTypeWhereInput;

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    some?: CostWeeklyByResourceTypeWhereInput;

    @Field(() => CostWeeklyByResourceTypeWhereInput, {nullable:true})
    none?: CostWeeklyByResourceTypeWhereInput;
}
