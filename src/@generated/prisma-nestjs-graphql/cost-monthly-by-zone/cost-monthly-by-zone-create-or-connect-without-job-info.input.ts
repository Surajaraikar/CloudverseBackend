import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostMonthlyByZoneWhereUniqueInput } from './cost-monthly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostMonthlyByZoneCreateWithoutJobInfoInput } from './cost-monthly-by-zone-create-without-job-info.input';

@InputType()
export class CostMonthlyByZoneCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostMonthlyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostMonthlyByZoneWhereUniqueInput)
    where!: CostMonthlyByZoneWhereUniqueInput;

    @Field(() => CostMonthlyByZoneCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostMonthlyByZoneCreateWithoutJobInfoInput)
    create!: CostMonthlyByZoneCreateWithoutJobInfoInput;
}
