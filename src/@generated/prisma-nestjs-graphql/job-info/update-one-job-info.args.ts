import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoUpdateInput } from './job-info-update.input';
import { Type } from 'class-transformer';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';

@ArgsType()
export class UpdateOneJobInfoArgs {

    @Field(() => JobInfoUpdateInput, {nullable:false})
    @Type(() => JobInfoUpdateInput)
    data!: JobInfoUpdateInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;
}
