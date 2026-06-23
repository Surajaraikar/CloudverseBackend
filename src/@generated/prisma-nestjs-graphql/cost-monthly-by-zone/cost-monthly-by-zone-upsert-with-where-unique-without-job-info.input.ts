import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneUpdateWithoutJobInfoInput } from './cost-monthly-by-zone-update-without-job-info.input';
import { CostMonthlyByZoneCreateWithoutJobInfoInput } from './cost-monthly-by-zone-create-without-job-info.input';

@InputType()
export class CostMonthlyByZoneUpsertWithWhereUniqueWithoutJobInfoInput {

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    where!: CostMonthlyByZoneWhereUniqueInput;

    @Field(() => CostMonthlyByZoneUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByZoneUpdateWithoutJobInfoInput)
    update!: CostMonthlyByZoneUpdateWithoutJobInfoInput;

    @Field(() => CostMonthlyByZoneCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByZoneCreateWithoutJobInfoInput)
    create!: CostMonthlyByZoneCreateWithoutJobInfoInput;
}
