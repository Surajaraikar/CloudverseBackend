import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneCreateInput } from './cost-daily-by-zone-create.input';
import { CostDailyByZoneUpdateInput } from './cost-daily-by-zone-update.input';

@ArgsType()
export class UpsertOneCostDailyByZoneArgs {

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    where!: CostDailyByZoneWhereUniqueInput;

    @Field(() => CostDailyByZoneCreateInput, {nullable:false})
    @Type(() => CostDailyByZoneCreateInput)
    create!: CostDailyByZoneCreateInput;

    @Field(() => CostDailyByZoneUpdateInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateInput)
    update!: CostDailyByZoneUpdateInput;
}
