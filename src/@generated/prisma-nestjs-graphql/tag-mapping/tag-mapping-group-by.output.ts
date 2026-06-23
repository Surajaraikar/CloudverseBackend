import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { TagMappingCountAggregate } from './tag-mapping-count-aggregate.output';
import { TagMappingAvgAggregate } from './tag-mapping-avg-aggregate.output';
import { TagMappingSumAggregate } from './tag-mapping-sum-aggregate.output';
import { TagMappingMinAggregate } from './tag-mapping-min-aggregate.output';
import { TagMappingMaxAggregate } from './tag-mapping-max-aggregate.output';

@ObjectType()
export class TagMappingGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    resourceDataId!: number;

    @Field(() => Int, {nullable:false})
    tagId!: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => TagMappingCountAggregate, {nullable:true})
    _count?: TagMappingCountAggregate;

    @Field(() => TagMappingAvgAggregate, {nullable:true})
    _avg?: TagMappingAvgAggregate;

    @Field(() => TagMappingSumAggregate, {nullable:true})
    _sum?: TagMappingSumAggregate;

    @Field(() => TagMappingMinAggregate, {nullable:true})
    _min?: TagMappingMinAggregate;

    @Field(() => TagMappingMaxAggregate, {nullable:true})
    _max?: TagMappingMaxAggregate;
}
