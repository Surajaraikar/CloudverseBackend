import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostMonthlyInput } from './job-info-create-without-cost-monthly.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostMonthlyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostMonthlyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostMonthlyInput)
    create!: JobInfoCreateWithoutCostMonthlyInput;
}
