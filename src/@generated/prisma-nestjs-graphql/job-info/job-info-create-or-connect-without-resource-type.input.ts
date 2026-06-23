import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceTypeInput } from './job-info-create-without-resource-type.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceTypeInput)
    create!: JobInfoCreateWithoutResourceTypeInput;
}
