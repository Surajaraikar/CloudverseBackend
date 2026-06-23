import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereInput } from '../job-info/job-info-where.input';
import { Type } from 'class-transformer';
import { JobInfoOrderByWithRelationInput } from '../job-info/job-info-order-by-with-relation.input';
import { JobInfoWhereUniqueInput } from '../job-info/job-info-where-unique.input';
import { Int } from '@nestjs/graphql';
import { JobInfoScalarFieldEnum } from '../job-info/job-info-scalar-field.enum';

@ArgsType()
export class FindFirstJobInfoOrThrowArgs {

    @Field(() => JobInfoWhereInput, {nullable:true})
    @Type(() => JobInfoWhereInput)
    where?: JobInfoWhereInput;

    @Field(() => [JobInfoOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<JobInfoOrderByWithRelationInput>;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    cursor?: JobInfoWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [JobInfoScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof JobInfoScalarFieldEnum>;
}
