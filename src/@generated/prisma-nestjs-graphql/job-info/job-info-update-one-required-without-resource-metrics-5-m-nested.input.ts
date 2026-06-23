import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceMetrics5mInput } from './job-info-create-without-resource-metrics-5-m.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceMetrics5mInput } from './job-info-create-or-connect-without-resource-metrics-5-m.input';
import { JobInfoUpsertWithoutResourceMetrics5mInput } from './job-info-upsert-without-resource-metrics-5-m.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutResourceMetrics5mInput } from './job-info-update-without-resource-metrics-5-m.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutResourceMetrics5mNestedInput {

    @Field(() => JobInfoCreateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceMetrics5mInput)
    create?: JobInfoCreateWithoutResourceMetrics5mInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceMetrics5mInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceMetrics5mInput;

    @Field(() => JobInfoUpsertWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutResourceMetrics5mInput)
    upsert?: JobInfoUpsertWithoutResourceMetrics5mInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceMetrics5mInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutResourceMetrics5mInput)
    update?: JobInfoUpdateWithoutResourceMetrics5mInput;
}
