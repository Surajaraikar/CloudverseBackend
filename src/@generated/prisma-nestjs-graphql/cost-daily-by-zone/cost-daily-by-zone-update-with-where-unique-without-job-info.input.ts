import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneUpdateWithoutJobInfoInput } from './cost-daily-by-zone-update-without-job-info.input';

@InputType()
export class CostDailyByZoneUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    where!: CostDailyByZoneWhereUniqueInput;

    @Field(() => CostDailyByZoneUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateWithoutJobInfoInput)
    data!: CostDailyByZoneUpdateWithoutJobInfoInput;
}
