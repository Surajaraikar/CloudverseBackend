import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoUpdateWithoutIntegrationInput } from './job-info-update-without-integration.input';

@InputType()
export class JobInfoUpdateWithWhereUniqueWithoutIntegrationInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutIntegrationInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutIntegrationInput)
    data!: JobInfoUpdateWithoutIntegrationInput;
}
