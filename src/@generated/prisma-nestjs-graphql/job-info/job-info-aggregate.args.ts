import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereInput } from './job-info-where.input';
import { Type } from 'class-transformer';
import { JobInfoOrderByWithRelationInput } from './job-info-order-by-with-relation.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { Int } from '@nestjs/graphql';
import { JobInfoCountAggregateInput } from './job-info-count-aggregate.input';
import { JobInfoAvgAggregateInput } from './job-info-avg-aggregate.input';
import { JobInfoSumAggregateInput } from './job-info-sum-aggregate.input';
import { JobInfoMinAggregateInput } from './job-info-min-aggregate.input';
import { JobInfoMaxAggregateInput } from './job-info-max-aggregate.input';

@ArgsType()
export class JobInfoAggregateArgs {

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

    @Field(() => JobInfoCountAggregateInput, {nullable:true})
    _count?: JobInfoCountAggregateInput;

    @Field(() => JobInfoAvgAggregateInput, {nullable:true})
    _avg?: JobInfoAvgAggregateInput;

    @Field(() => JobInfoSumAggregateInput, {nullable:true})
    _sum?: JobInfoSumAggregateInput;

    @Field(() => JobInfoMinAggregateInput, {nullable:true})
    _min?: JobInfoMinAggregateInput;

    @Field(() => JobInfoMaxAggregateInput, {nullable:true})
    _max?: JobInfoMaxAggregateInput;
}
