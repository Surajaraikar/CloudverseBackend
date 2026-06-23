import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByRegionCreateInput } from './cost-weekly-by-region-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostWeeklyByRegionArgs {

    @Field(() => CostWeeklyByRegionCreateInput, {nullable:false})
    @Type(() => CostWeeklyByRegionCreateInput)
    @ValidateNested()
    data!: CostWeeklyByRegionCreateInput;
}
