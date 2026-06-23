import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutIntegrationInput } from './job-info-create-without-integration.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutIntegrationInput } from './job-info-create-or-connect-without-integration.input';
import { JobInfoCreateManyIntegrationInputEnvelope } from './job-info-create-many-integration-input-envelope.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@InputType()
export class JobInfoUncheckedCreateNestedManyWithoutIntegrationInput {

    @Field(() => [JobInfoCreateWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoCreateWithoutIntegrationInput)
    create?: Array<JobInfoCreateWithoutIntegrationInput>;

    @Field(() => [JobInfoCreateOrConnectWithoutIntegrationInput], {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutIntegrationInput)
    connectOrCreate?: Array<JobInfoCreateOrConnectWithoutIntegrationInput>;

    @Field(() => JobInfoCreateManyIntegrationInputEnvelope, {nullable:true})
    @Type(() => JobInfoCreateManyIntegrationInputEnvelope)
    createMany?: JobInfoCreateManyIntegrationInputEnvelope;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: Array<JobInfoWhereUniqueInput>;
}
