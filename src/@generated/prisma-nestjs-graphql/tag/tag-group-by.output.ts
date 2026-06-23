import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { TagType } from '../prisma/tag-type.enum';
import { TagCountAggregate } from './tag-count-aggregate.output';
import { TagAvgAggregate } from './tag-avg-aggregate.output';
import { TagSumAggregate } from './tag-sum-aggregate.output';
import { TagMinAggregate } from './tag-min-aggregate.output';
import { TagMaxAggregate } from './tag-max-aggregate.output';

@ObjectType()
export class TagGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    orgId!: number;

    @Field(() => TagType, {nullable:false})
    type!: keyof typeof TagType;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:false})
    value!: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => TagCountAggregate, {nullable:true})
    _count?: TagCountAggregate;

    @Field(() => TagAvgAggregate, {nullable:true})
    _avg?: TagAvgAggregate;

    @Field(() => TagSumAggregate, {nullable:true})
    _sum?: TagSumAggregate;

    @Field(() => TagMinAggregate, {nullable:true})
    _min?: TagMinAggregate;

    @Field(() => TagMaxAggregate, {nullable:true})
    _max?: TagMaxAggregate;
}
