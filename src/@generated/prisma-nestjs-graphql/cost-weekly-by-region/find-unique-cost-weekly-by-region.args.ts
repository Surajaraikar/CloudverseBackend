import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereUniqueInput } from './cost-weekly-by-region-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;
}
