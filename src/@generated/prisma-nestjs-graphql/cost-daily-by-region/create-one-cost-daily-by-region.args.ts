import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByRegionCreateInput } from './cost-daily-by-region-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostDailyByRegionArgs {

    @Field(() => CostDailyByRegionCreateInput, {nullable:false})
    @Type(() => CostDailyByRegionCreateInput)
    @ValidateNested()
    data!: CostDailyByRegionCreateInput;
}
