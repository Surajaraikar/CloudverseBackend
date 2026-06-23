import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostWeeklyInput } from './job-info-create-without-cost-weekly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostWeeklyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostWeeklyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostWeeklyInput)
    create!: JobInfoCreateWithoutCostWeeklyInput;
}
