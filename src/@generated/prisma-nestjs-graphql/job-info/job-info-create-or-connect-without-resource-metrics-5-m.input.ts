import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetrics5mInput } from './job-info-create-without-resource-metrics-5-m.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceMetrics5mInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetrics5mInput)
    create!: JobInfoCreateWithoutResourceMetrics5mInput;
}
