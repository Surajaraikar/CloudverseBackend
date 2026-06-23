import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceDataInput } from './job-info-create-without-resource-data.input';

@InputType()
export class JobInfoCreateOrConnectWithoutResourceDataInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceDataInput)
    create!: JobInfoCreateWithoutResourceDataInput;
}
