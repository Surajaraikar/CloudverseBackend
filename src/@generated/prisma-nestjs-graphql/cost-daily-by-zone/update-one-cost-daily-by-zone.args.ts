import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneUpdateInput } from './cost-daily-by-zone-update.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';

@ArgsType()
export class UpdateOneCostDailyByZoneArgs {

    @Field(() => CostDailyByZoneUpdateInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateInput)
    data!: CostDailyByZoneUpdateInput;

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    where!: CostDailyByZoneWhereUniqueInput;
}
