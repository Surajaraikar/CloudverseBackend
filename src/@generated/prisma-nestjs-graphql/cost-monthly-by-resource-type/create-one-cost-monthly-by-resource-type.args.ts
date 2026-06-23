import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByResourceTypeCreateInput } from './cost-monthly-by-resource-type-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyByResourceTypeArgs {

    @Field(() => CostMonthlyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostMonthlyByResourceTypeCreateInput)
    @ValidateNested()
    data!: CostMonthlyByResourceTypeCreateInput;
}
