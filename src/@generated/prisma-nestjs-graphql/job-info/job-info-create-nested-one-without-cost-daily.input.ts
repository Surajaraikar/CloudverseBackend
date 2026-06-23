import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyInput } from './job-info-create-without-cost-daily.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyInput } from './job-info-create-or-connect-without-cost-daily.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostDailyInput {

    @Field(() => JobInfoCreateWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyInput)
    create?: JobInfoCreateWithoutCostDailyInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
