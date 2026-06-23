import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetrics5mInput } from './job-info-create-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetrics5mInput } from './job-info-create-or-connect-without-resource-metrics-5-m.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoCreateNestedOneWithoutResourceMetrics5mInput {

    @Field(() => JobInfoCreateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetrics5mInput)
    create?: JobInfoCreateWithoutResourceMetrics5mInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetrics5mInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetrics5mInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;
}
