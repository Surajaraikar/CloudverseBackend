import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceMetrics5mInput } from './job-info-update-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceMetrics5mInput } from './job-info-create-without-resource-metrics-5-m.input';

@InputType()
export class JobInfoUpsertWithoutResourceMetrics5mInput {

    @Field(() => JobInfoUpdateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceMetrics5mInput)
    update!: JobInfoUpdateWithoutResourceMetrics5mInput;

    @Field(() => JobInfoCreateWithoutResourceMetrics5mInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceMetrics5mInput)
    create!: JobInfoCreateWithoutResourceMetrics5mInput;
}
