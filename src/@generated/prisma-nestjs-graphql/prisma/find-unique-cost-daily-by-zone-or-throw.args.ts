import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CostDailyByZoneWhereUniqueInput } from '../cost-daily-by-zone/cost-daily-by-zone-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCostDailyByZoneOrThrowArgs {

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    where!: CostDailyByZoneWhereUniqueInput;
}
