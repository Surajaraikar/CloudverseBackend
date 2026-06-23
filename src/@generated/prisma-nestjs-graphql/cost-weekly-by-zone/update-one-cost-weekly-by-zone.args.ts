import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneUpdateInput } from './cost-weekly-by-zone-update.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';

@ArgsType()
export class UpdateOneCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneUpdateInput, {nullable:false})
    @Type(() => CostWeeklyByZoneUpdateInput)
    data!: CostWeeklyByZoneUpdateInput;

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    where!: CostWeeklyByZoneWhereUniqueInput;
}
