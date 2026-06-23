import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionWhereUniqueInput } from '../cost-daily-by-region/cost-daily-by-region-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostDailyByRegionOrThrowArgs {

    @Field(() => CostDailyByRegionWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByRegionWhereUniqueInput)
    where!: CostDailyByRegionWhereUniqueInput;
}
