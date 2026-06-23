import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByRegionCreateInput } from './cost-monthly-by-region-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyByRegionArgs {

    @Field(() => CostMonthlyByRegionCreateInput, {nullable:false})
    @Type(() => CostMonthlyByRegionCreateInput)
    @ValidateNested()
    data!: CostMonthlyByRegionCreateInput;
}
