import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoUpdateWithoutResourceTypeInput } from './job-info-update-without-resource-type.input';
import { JobInfoCreateWithoutResourceTypeInput } from './job-info-create-without-resource-type.input';

@InputType()
export class JobInfoUpsertWithWhereUniqueWithoutResourceTypeInput {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceTypeInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceTypeInput)
    update!: JobInfoUpdateWithoutResourceTypeInput;

    @Field(() => JobInfoCreateWithoutResourceTypeInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceTypeInput)
    create!: JobInfoCreateWithoutResourceTypeInput;
}
