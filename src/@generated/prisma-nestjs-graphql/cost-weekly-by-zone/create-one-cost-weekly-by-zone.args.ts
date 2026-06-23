import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneCreateInput } from './cost-weekly-by-zone-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneCreateInput, {nullable:false})
    @Type(() => CostWeeklyByZoneCreateInput)
    @ValidateNested()
    data!: CostWeeklyByZoneCreateInput;
}
