import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoUpdateWithoutIntegrationInput } from './job-info-update-without-integration.input';
import { JobInfoCreateWithoutIntegrationInput } from './job-info-create-without-integration.input';

@InputType()
export class JobInfoUpsertWithWhereUniqueWithoutIntegrationInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutIntegrationInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutIntegrationInput)
    update!: JobInfoUpdateWithoutIntegrationInput;

    @Field(() => JobInfoCreateWithoutIntegrationInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutIntegrationInput)
    create!: JobInfoCreateWithoutIntegrationInput;
}
