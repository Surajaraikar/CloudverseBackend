import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoUpdateManyMutationInput } from './job-info-update-many-mutation.input';
import { Type } from 'class-transformer';
import { JobInfoWhereInput } from './job-info-where.input';

@ArgsType()
export class UpdateManyJobInfoArgs {

    @Field(() => JobInfoUpdateManyMutationInput, {nullable:false})
    @Type(() => JobInfoUpdateManyMutationInput)
    data!: JobInfoUpdateManyMutationInput;

    @Field(() => JobInfoWhereInput, {nullable:true})
    @Type(() => JobInfoWhereInput)
    where?: JobInfoWhereInput;
}
