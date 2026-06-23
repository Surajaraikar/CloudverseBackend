import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByResourceTypeCreateInput } from './cost-weekly-by-resource-type-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostWeeklyByResourceTypeArgs {

    @Field(() => CostWeeklyByResourceTypeCreateInput, {nullable:false})
    @Type(() => CostWeeklyByResourceTypeCreateInput)
    @ValidateNested()
    data!: CostWeeklyByResourceTypeCreateInput;
}
