import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoScalarWhereInput } from './job-info-scalar-where.input';
import { Type } from 'class-transformer';
import { JobInfoUpdateManyMutationInput } from './job-info-update-many-mutation.input';

@InputType()
export class JobInfoUpdateManyWithWhereWithoutResourceTypeInput {

    @Field(() => JobInfoScalarWhereInput, {nullable:false})
    @Type(() => JobInfoScalarWhereInput)
    where!: JobInfoScalarWhereInput;

    @Field(() => JobInfoUpdateManyMutationInput, {nullable:false})
    @Type(() => JobInfoUpdateManyMutationInput)
    data!: JobInfoUpdateManyMutationInput;
}
