import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereInput } from './job-info-where.input';

@InputType()
export class JobInfoRelationFilter {

    @Field(() => JobInfoWhereInput, {nullable:true})
    is?: JobInfoWhereInput;

    @Field(() => JobInfoWhereInput, {nullable:true})
    isNot?: JobInfoWhereInput;
}
