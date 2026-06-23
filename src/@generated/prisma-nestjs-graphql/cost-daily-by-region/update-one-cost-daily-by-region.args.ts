import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionUpdateInput } from './cost-daily-by-region-update.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';

@ArgsType()
export class UpdateOneCostDailyByRegionArgs {

    @Field(() => CostDailyByRegionUpdateInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateInput)
    data!: CostDailyByRegionUpdateInput;

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;
}
