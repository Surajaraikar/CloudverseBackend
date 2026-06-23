import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutCostWeeklyByResourceTypeInput } from './job-info-create-without-cost-weekly-by-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput } from './job-info-create-or-connect-without-cost-weekly-by-resource-type.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutCostWeeklyByResourceTypeInput {

    @Field(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutCostWeeklyByResourceTypeInput)
    create?: JobInfoCreateWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutCostWeeklyByResourceTypeInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
