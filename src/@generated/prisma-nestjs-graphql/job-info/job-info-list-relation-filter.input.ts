import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoWhereInput } from './job-info-where.input';

@InputType()
export class JobInfoListRelationFilter {

    @Field(() => JobInfoWhereInput, {nullable:true})
    every?: JobInfoWhereInput;

    @Field(() => JobInfoWhereInput, {nullable:true})
    some?: JobInfoWhereInput;

    @Field(() => JobInfoWhereInput, {nullable:true})
    none?: JobInfoWhereInput;
}
