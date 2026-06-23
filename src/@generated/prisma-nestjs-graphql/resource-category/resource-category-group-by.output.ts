import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceCategoryType } from '../prisma/resource-category-type.enum';
import { ResourceCategoryCountAggregate } from './resource-category-count-aggregate.output';
import { ResourceCategoryAvgAggregate } from './resource-category-avg-aggregate.output';
import { ResourceCategorySumAggregate } from './resource-category-sum-aggregate.output';
import { ResourceCategoryMinAggregate } from './resource-category-min-aggregate.output';
import { ResourceCategoryMaxAggregate } from './resource-category-max-aggregate.output';

@ObjectType()
export class ResourceCategoryGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => ResourceCategoryType, {nullable:false})
    type!: keyof typeof ResourceCategoryType;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => ResourceCategoryCountAggregate, {nullable:true})
    _count?: ResourceCategoryCountAggregate;

    @Field(() => ResourceCategoryAvgAggregate, {nullable:true})
    _avg?: ResourceCategoryAvgAggregate;

    @Field(() => ResourceCategorySumAggregate, {nullable:true})
    _sum?: ResourceCategorySumAggregate;

    @Field(() => ResourceCategoryMinAggregate, {nullable:true})
    _min?: ResourceCategoryMinAggregate;

    @Field(() => ResourceCategoryMaxAggregate, {nullable:true})
    _max?: ResourceCategoryMaxAggregate;
}
