import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateWithoutResourceDataInput } from './job-info-update-without-resource-data.input';
import { Type } from 'class-transformer';
import { JobInfoCreateWithoutResourceDataInput } from './job-info-create-without-resource-data.input';

@InputType()
export class JobInfoUpsertWithoutResourceDataInput {

    @Field(() => JobInfoUpdateWithoutResourceDataInput, {nullable:false})
    @Type(() => JobInfoUpdateWithoutResourceDataInput)
    update!: JobInfoUpdateWithoutResourceDataInput;

    @Field(() => JobInfoCreateWithoutResourceDataInput, {nullable:false})
    @Type(() => JobInfoCreateWithoutResourceDataInput)
    create!: JobInfoCreateWithoutResourceDataInput;
}
