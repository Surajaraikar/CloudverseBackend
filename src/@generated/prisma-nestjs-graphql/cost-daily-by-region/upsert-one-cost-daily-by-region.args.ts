import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereUniqueInput } from './cost-daily-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByRegionCreateInput } from './cost-daily-by-region-create.input';
import { CostDailyByRegionUpdateInput } from './cost-daily-by-region-update.input';

@ArgsType()
export class UpsertOneCostDailyByRegionArgs {

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;

    @Field(() => CostDailyByRegionCreateInput, {nullable:false})
    @Type(() => CostDailyByRegionCreateInput)
    create!: CostDailyByRegionCreateInput;

    @Field(() => CostDailyByRegionUpdateInput, {nullable:false})
    @Type(() => CostDailyByRegionUpdateInput)
    update!: CostDailyByRegionUpdateInput;
}
