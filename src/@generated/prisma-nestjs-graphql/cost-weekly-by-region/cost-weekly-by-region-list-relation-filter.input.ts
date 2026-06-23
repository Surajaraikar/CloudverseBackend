import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereInput } from './cost-weekly-by-region-where.input';

@InputType()
export class CostWeeklyByRegionListRelationFilter {

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    every?: CostWeeklyByRegionWhereInput;

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    some?: CostWeeklyByRegionWhereInput;

    @Field(() => CostWeeklyByRegionWhereInput, {nullable:true})
    none?: CostWeeklyByRegionWhereInput;
}
