import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByResourceTypeCreateInput } from './cost-daily-by-resource-type-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostDailyByResourceTypeArgs {

    @Field(() => CostDailyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostDailyByResourceTypeCreateInput)
    @ValidateNested()
    data!: CostDailyByResourceTypeCreateInput;
}
