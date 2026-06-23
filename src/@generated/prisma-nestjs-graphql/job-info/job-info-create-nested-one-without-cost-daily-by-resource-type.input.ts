import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostDailyByResourceTypeInput } from './job-info-create-without-cost-daily-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostDailyByResourceTypeInput } from './job-info-create-or-connect-without-cost-daily-by-resource-type.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostDailyByResourceTypeInput {

    @Field(() => JobInfoCreateWithoutCostDailyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostDailyByResourceTypeInput)
    create?: JobInfoCreateWithoutCostDailyByResourceTypeInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostDailyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostDailyByResourceTypeInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostDailyByResourceTypeInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
