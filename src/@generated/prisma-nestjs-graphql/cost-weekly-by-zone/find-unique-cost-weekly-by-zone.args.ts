import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostWeeklyByZoneArgs {

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    where!: CostWeeklyByZoneWhereUniqueInput;
}
