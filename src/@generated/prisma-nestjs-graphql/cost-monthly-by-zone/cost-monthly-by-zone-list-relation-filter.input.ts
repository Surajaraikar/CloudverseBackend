import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereInput } from './cost-monthly-by-zone-where.input';

@InputType()
export class CostMonthlyByZoneListRelationFilter {

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    every?: CostMonthlyByZoneWhereInput;

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    some?: CostMonthlyByZoneWhereInput;

    @Field(() => CostMonthlyByZoneWhereInput, {nullable:true})
    none?: CostMonthlyByZoneWhereInput;
}
