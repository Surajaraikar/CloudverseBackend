import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneWhereInput } from './cost-daily-by-zone-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCostDailyByZoneArgs {

    @Field(() => CostDailyByZoneWhereInput, {nullable:true})
    @Type(() => CostDailyByZoneWhereInput)
    where?: CostDailyByZoneWhereInput;
}
