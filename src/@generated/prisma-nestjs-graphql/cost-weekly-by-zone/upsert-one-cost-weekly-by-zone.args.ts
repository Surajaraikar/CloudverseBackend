import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneCreateInput } from './cost-weekly-by-zone-create.input';
import { CostWeeklyByZoneUpdateInput } from './cost-weekly-by-zone-update.input';

@ArgsType()
export class UpsertOneCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    where!: CostWeeklyByZoneWhereUniqueInput;

    @Field(() => CostWeeklyByZoneCreateInput, {nullable:false})
    @Type(() => CostWeeklyByZoneCreateInput)
    create!: CostWeeklyByZoneCreateInput;

    @Field(() => CostWeeklyByZoneUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByZoneUpdateInput)
    update!: CostWeeklyByZoneUpdateInput;
}
