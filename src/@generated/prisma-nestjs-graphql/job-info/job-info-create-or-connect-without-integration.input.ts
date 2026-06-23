import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutIntegrationInput } from './job-info-create-without-integration.input';

@InputType()
export class JobInfoCreateOrConnectWithoutIntegrationInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutIntegrationInput)
    create!: JobInfoCreateWithoutIntegrationInput;
}
