import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereInput } from './cost-daily-by-region-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostDailyByRegionArgs {

    @Field(() => CostDailyByRegionWhereInput, {nullable:true})
    @Type(() => CostDailyByRegionWhereInput)
    where?: CostDailyByRegionWhereInput;
}
