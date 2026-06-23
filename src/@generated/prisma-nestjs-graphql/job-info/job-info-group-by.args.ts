import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { JobInfoWhereInput } from './job-info-where.input';
import { Type } from 'class-transformer';
import { JobInfoOrderByWithAggregationInput } from './job-info-order-by-with-aggregation.input';
import { JobInfoScalarFieldEnum } from './job-info-scalar-field.enum';
import { JobInfoScalarWhereWithAggregatesInput } from './job-info-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { JobInfoCountAggregateInput } from './job-info-count-aggregate.input';
import { JobInfoAvgAggregateInput } from './job-info-avg-aggregate.input';
import { JobInfoSumAggregateInput } from './job-info-sum-aggregate.input';
import { JobInfoMinAggregateInput } from './job-info-min-aggregate.input';
import { JobInfoMaxAggregateInput } from './job-info-max-aggregate.input';

@ArgsType()
export class JobInfoGroupByArgs {

    @Field(() => JobInfoWhereInput, {nullable:true})
    @Type(() => JobInfoWhereInput)
    where?: JobInfoWhereInput;

    @Field(() => [JobInfoOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<JobInfoOrderByWithAggregationInput>;

    @Field(() => [JobInfoScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof JobInfoScalarFieldEnum>;

    @Field(() => JobInfoScalarWhereWithAggregatesInput, {nullable:true})
    having?: JobInfoScalarWhereWithAggregatesInput;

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
