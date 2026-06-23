import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutIntegrationInput } from './job-info-create-without-integration.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutIntegrationInput } from './job-info-create-or-connect-without-integration.input';
import { JobInfoUpsertWithWhereUniqueWithoutIntegrationInput } from './job-info-upsert-with-where-unique-without-integration.input';
import { JobInfoCreateManyIntegrationInputEnvelope } from './job-info-create-many-integration-input-envelope.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithWhereUniqueWithoutIntegrationInput } from './job-info-update-with-where-unique-without-integration.input';
import { JobInfoUpdateManyWithWhereWithoutIntegrationInput } from './job-info-update-many-with-where-without-integration.input';
import { JobInfoScalarWhereInput } from './job-info-scalar-where.input';

@InputType()
export class JobInfoUncheckedUpdateManyWithoutIntegrationNestedInput {

    @Field(() => [JobInfoCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoCreateWithoutIntegrationInput)
    create?: Array<JobInfoCreateWithoutIntegrationInput>;

    @Field(() => [JobInfoCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<JobInfoCreateOrConnectWithoutIntegrationInput>;

    @Field(() => [JobInfoUpsertWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoUpsertWithWhereUniqueWithoutIntegrationInput)
    upsert?: Array<JobInfoUpsertWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => JobInfoCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => JobInfoCreateManyIntegrationInputEnvelope)
    createMany?: JobInfoCreateManyIntegrationInputEnvelope;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    set?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    disconnect?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    delete?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoUpdateWithWhereUniqueWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoUpdateWithWhereUniqueWithoutIntegrationInput)
    update?: Array<JobInfoUpdateWithWhereUniqueWithoutIntegrationInput>;

    @Field(() => [JobInfoUpdateManyWithWhereWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoUpdateManyWithWhereWithoutIntegrationInput)
    updateMany?: Array<JobInfoUpdateManyWithWhereWithoutIntegrationInput>;

    @Field(() => [JobInfoScalarWhereInput], {nullable:true})
    @Type(() => JobInfoScalarWhereInput)
    deleteMany?: Array<JobInfoScalarWhereInput>;
}
