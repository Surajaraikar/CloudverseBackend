import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { JobStatus } from '../prisma/job-status.enum';
import { JobInfoCountAggregate } from './job-info-count-aggregate.output';
import { JobInfoAvgAggregate } from './job-info-avg-aggregate.output';
import { JobInfoSumAggregate } from './job-info-sum-aggregate.output';
import { JobInfoMinAggregate } from './job-info-min-aggregate.output';
import { JobInfoMaxAggregate } from './job-info-max-aggregate.output';

@ObjectType()
export class JobInfoGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => Int, {nullable:false})
    resourceTypeId!: number;

    @Field(() => Int, {nullable:false})
    integrationId!: number;

    @Field(() => JobStatus, {nullable:false})
    status!: keyof typeof JobStatus;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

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
