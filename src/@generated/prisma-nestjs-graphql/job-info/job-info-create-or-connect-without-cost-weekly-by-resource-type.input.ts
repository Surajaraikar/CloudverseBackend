import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyByResourceTypeInput } from './job-info-create-without-cost-weekly-by-resource-type.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostWeeklyByResourceTypeInput;
}
