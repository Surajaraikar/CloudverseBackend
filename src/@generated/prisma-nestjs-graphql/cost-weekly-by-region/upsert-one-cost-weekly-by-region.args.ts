import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionCreateInput } from './cost-weekly-by-region-create.input';
import { CostWeeklyByRegionUpdateInput } from './cost-weekly-by-region-update.input';

@ArgsType()
export class UpsertOneCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;

    @Field(() => CostWeeklyByRegionCreateInput, {nullable:false})
    @Type(() => CostWeeklyByRegionCreateInput)
    create!: CostWeeklyByRegionCreateInput;

    @Field(() => CostWeeklyByRegionUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByRegionUpdateInput)
    update!: CostWeeklyByRegionUpdateInput;
}
