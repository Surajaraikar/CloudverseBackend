import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionWhereUniqueInput } from '../cost-weekly-by-region/cost-weekly-by-region-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostWeeklyByRegionOrThrowArgs {

    @Field(() => CostWeeklyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByRegionWhereUniqueInput)
    where!: CostWeeklyByRegionWhereUniqueInput;
}
