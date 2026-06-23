import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionWhereInput } from './cost-monthly-by-region-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionWhereInput, {nullable:true})
    @Type(() => CostMonthlyByRegionWhereInput)
    where?: CostMonthlyByRegionWhereInput;
}
