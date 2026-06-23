import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneUpdateWithoutJobInfoInput } from './cost-weekly-by-zone-update-without-job-info.input';
import { CostWeeklyByZoneCreateWithoutJobInfoInput } from './cost-weekly-by-zone-create-without-job-info.input';

@InputType()
export class CostWeeklyByZoneUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    where!: CostWeeklyByZoneWhereUniqueInput;

    @Field(() => CostWeeklyByZoneUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByZoneUpdateWithoutJobInfoInput)
    update!: CostWeeklyByZoneUpdateWithoutJobInfoInput;

    @Field(() => CostWeeklyByZoneCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByZoneCreateWithoutJobInfoInput)
    create!: CostWeeklyByZoneCreateWithoutJobInfoInput;
}
