import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostDailyByZoneWhereUniqueInput } from './cost-daily-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostDailyByZoneUpdateWithoutJobInfoInput } from './cost-daily-by-zone-update-without-job-info.input';
import { CostDailyByZoneCreateWithoutJobInfoInput } from './cost-daily-by-zone-create-without-job-info.input';

@InputType()
export class CostDailyByZoneUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostDailyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostDailyByZoneWhereUniqueInput)
    where!: CostDailyByZoneWhereUniqueInput;

    @Field(() => CostDailyByZoneUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByZoneUpdateWithoutJobInfoInput)
    update!: CostDailyByZoneUpdateWithoutJobInfoInput;

    @Field(() => CostDailyByZoneCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostDailyByZoneCreateWithoutJobInfoInput)
    create!: CostDailyByZoneCreateWithoutJobInfoInput;
}
