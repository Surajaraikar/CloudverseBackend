import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { JobInfoCountAggregate } from './job-info-count-aggregate.output';
import { JobInfoAvgAggregate } from './job-info-avg-aggregate.output';
import { JobInfoSumAggregate } from './job-info-sum-aggregate.output';
import { JobInfoMinAggregate } from './job-info-min-aggregate.output';
import { JobInfoMaxAggregate } from './job-info-max-aggregate.output';

@ObjectType()
export class AggregateJobInfo {

    @Field(() => JobInfoCountAggregate, {nullable:true})
    _count?: JobInfoCountAggregate;

    @Field(() => JobInfoAvgAggregate, {nullable:true})
    _avg?: JobInfoAvgAggregate;

    @Field(() => JobInfoSumAggregate, {nullable:true})
    _sum?: JobInfoSumAggregate;

    @Field(() => JobInfoMinAggregate, {nullable:true})
    _min?: JobInfoMinAggregate;

    @Field(() => JobInfoMaxAggregate, {nullable:true})
    _max?: JobInfoMaxAggregate;
}
