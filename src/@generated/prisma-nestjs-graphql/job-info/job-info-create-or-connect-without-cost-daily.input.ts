import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutCostDailyInput } from './job-info-create-without-cost-daily.input';

@InputType()
export class JobInfoCreateOrConnectWithoutCostDailyInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutCostDailyInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutCostDailyInput)
    create!: JobInfoCreateWithoutCostDailyInput;
}
