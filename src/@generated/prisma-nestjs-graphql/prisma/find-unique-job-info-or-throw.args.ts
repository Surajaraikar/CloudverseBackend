import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereUniqueInput } from '../job-info/job-info-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueJobInfoOrThrowArgs {

    @Field(() => JobInfoWhereUniqueInput, {nullable:false})
    @Type(() => JobInfoWhereUniqueInput)
    where!: JobInfoWhereUniqueInput;
}
