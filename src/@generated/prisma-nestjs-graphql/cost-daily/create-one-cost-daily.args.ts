import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyCreateInput } from './cost-daily-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostDailyArgs {

    @Field(() => CostDailyCreateInput, {nullable:false})
    @Type(() => CostDailyCreateInput)
    @ValidateNested()
    data!: CostDailyCreateInput;
}
