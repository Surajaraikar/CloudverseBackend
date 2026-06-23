import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyCreateInput } from './cost-weekly-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostWeeklyArgs {

    @Field(() => CostWeeklyCreateInput, {nullable:false})
    @Type(() => CostWeeklyCreateInput)
    @ValidateNested()
    data!: CostWeeklyCreateInput;
}
