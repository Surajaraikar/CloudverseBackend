import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereInput } from './job-info-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyJobInfoArgs {

    @Field(() => JobInfoWhereInput, {nullable:true})
    @Type(() => JobInfoWhereInput)
    where?: JobInfoWhereInput;
}
