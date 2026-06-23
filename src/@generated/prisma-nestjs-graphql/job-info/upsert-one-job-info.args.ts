import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Type } from 'class-transformer';
import { JobInfoCreateInput } from './job-info-create.input';
import { JobInfoUpdateInput } from './job-info-update.input';

@ArgsType()
export class UpsertOneJobInfoArgs {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;

    @Field(() => JobInfoCreateInput, {nullable:false})
    @Type(() => JobInfoCreateInput)
    create!: JobInfoCreateInput;

    @Field(() => JobInfoUpdateInput, {nullable:false})
    @Type(() => JobInfoUpdateInput)
    update!: JobInfoUpdateInput;
}
