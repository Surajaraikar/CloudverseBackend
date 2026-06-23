import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostMonthlyByZoneCreateInput } from './cost-monthly-by-zone-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostMonthlyByZoneArgs {

    @Field(() => CostMonthlyByZoneCreateInput, {nullable:false})
    @Type(() => CostMonthlyByZoneCreateInput)
    @ValidateNested()
    data!: CostMonthlyByZoneCreateInput;
}
