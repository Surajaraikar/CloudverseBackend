import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyCreateInput } from './cost-monthly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyArgs {

    @Field(() => CostMonthlyCreateInput, {nullable:false})
    @Type(() => CostMonthlyCreateInput)
    @ValidateNested()
    data!: CostMonthlyCreateInput;
}
