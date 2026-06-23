import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyByResourceTypeInput } from './job-info-create-without-cost-monthly-by-resource-type.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput)
    create!: JobInfoCreateWithoutCostMonthlyByResourceTypeInput;
}
