import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionUpdateInput } from './cost-weekly-by-region-update.input';
import { Type } from 'class-transformer';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';

@ArgsType()
export class UpdateOneCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByRegionUpdateInput)
    data!: CostWeeklyByRegionUpdateInput;

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;
}
