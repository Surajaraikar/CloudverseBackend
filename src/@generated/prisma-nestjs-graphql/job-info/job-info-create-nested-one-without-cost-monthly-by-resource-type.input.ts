import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostMonthlyByResourceTypeInput } from './job-info-create-without-cost-monthly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput } from './job-info-create-or-connect-without-cost-monthly-by-resource-type.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostMonthlyByResourceTypeInput {

    @Field(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostMonthlyByResourceTypeInput)
    create?: JobInfoCreateWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostMonthlyByResourceTypeInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
