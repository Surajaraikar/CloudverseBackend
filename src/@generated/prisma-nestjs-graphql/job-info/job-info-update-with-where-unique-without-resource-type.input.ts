import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoUpdateWithoutResourceTypeInput } from './job-info-update-without-resource-type.input';

@InputType()
export class JobInfoUpdateWithWhereUniqueWithoutResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceTypeInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceTypeInput)
    data!: JobInfoUpdateWithoutResourceTypeInput;
}
