import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneCreateInput } from './cost-daily-by-zone-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneCostDailyByZoneArgs {

    @Field(() => CostDailyByZoneCreateInput, {nullable:false})
    @Type(() => CostDailyByZoneCreateInput)
    @ValidateNested()
    data!: CostDailyByZoneCreateInput;
}
