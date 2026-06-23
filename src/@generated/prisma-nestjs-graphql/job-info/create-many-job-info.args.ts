import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoCreateManyInput } from './job-info-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyJobInfoArgs {

    @Field(() => [JobInfoCreateManyInput], {nullable:false})
    @Type(() => JobInfoCreateManyInput)
    data!: Array<JobInfoCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
