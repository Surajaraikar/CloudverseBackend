import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereInput } from './cost-weekly-by-zone-where.input';

@InputType()
export class CostWeeklyByZoneListRelationFilter {

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    every?: CostWeeklyByZoneWhereInput;

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    some?: CostWeeklyByZoneWhereInput;

    @Field(() => CostWeeklyByZoneWhereInput, {nullable:true})
    none?: CostWeeklyByZoneWhereInput;
}
