import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByRegionWhereInput } from './cost-daily-by-region-where.input';

@InputType()
export class CostDailyByRegionListRelationFilter {

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    every?: CostDailyByRegionWhereInput;

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    some?: CostDailyByRegionWhereInput;

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    none?: CostDailyByRegionWhereInput;
}
