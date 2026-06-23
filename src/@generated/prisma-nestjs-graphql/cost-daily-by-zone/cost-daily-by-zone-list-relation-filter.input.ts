import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneWhereInput } from './cost-daily-by-zone-where.input';

@InputType()
export class CostDailyByZoneListRelationFilter {

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    every?: CostDailyByZoneWhereInput;

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    some?: CostDailyByZoneWhereInput;

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    none?: CostDailyByZoneWhereInput;
}
