import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereInput } from './cost-monthly-by-region-where.input';

@InputType()
export class CostMonthlyByRegionListRelationFilter {

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    every?: CostMonthlyByRegionWhereInput;

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    some?: CostMonthlyByRegionWhereInput;

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    none?: CostMonthlyByRegionWhereInput;
}
