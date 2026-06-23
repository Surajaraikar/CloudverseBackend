import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyInput } from './job-info-create-without-cost-monthly.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyInput } from './job-info-create-or-connect-without-cost-monthly.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyInput)
    create?: JobInfoCreateWithoutCostMonthlyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
