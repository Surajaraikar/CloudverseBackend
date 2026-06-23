import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CostWeeklyByZoneWhereUniqueInput } from './cost-weekly-by-zone-where-unique.input';
import { Type } from 'class-transformer';
import { CostWeeklyByZoneCreateWithoutJobInfoInput } from './cost-weekly-by-zone-create-without-job-info.input';

@InputType()
export class CostWeeklyByZoneCreateOrConnectWithoutJobInfoInput {

    @Field(() => CostWeeklyByZoneWhereUniqueInput, {nullable:false})
    @Type(() => CostWeeklyByZoneWhereUniqueInput)
    where!: CostWeeklyByZoneWhereUniqueInput;

    @Field(() => CostWeeklyByZoneCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => CostWeeklyByZoneCreateWithoutJobInfoInput)
    create!: CostWeeklyByZoneCreateWithoutJobInfoInput;
}
