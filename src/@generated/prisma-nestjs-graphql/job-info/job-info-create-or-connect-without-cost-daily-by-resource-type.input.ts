import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyByResourceTypeInput } from './job-info-create-without-cost-daily-by-resource-type.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostDailyByResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostDailyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostDailyByResourceTypeInput;
}
