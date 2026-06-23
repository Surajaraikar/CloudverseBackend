import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyInput } from './job-info-create-without-cost-weekly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyInput } from './job-info-create-or-connect-without-cost-weekly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostWeeklyInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyInput)
    create?: JobInfoCreateWithoutCostWeeklyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
