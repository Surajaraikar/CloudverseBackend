import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CloudProvider } from '../prisma/cloud-provider.enum';
import { GraphQLJSON } from 'graphql-type-json';
import { RegionMappingCountAggregate } from './region-mapping-count-aggregate.output';
import { RegionMappingAvgAggregate } from './region-mapping-avg-aggregate.output';
import { RegionMappingSumAggregate } from './region-mapping-sum-aggregate.output';
import { RegionMappingMinAggregate } from './region-mapping-min-aggregate.output';
import { RegionMappingMaxAggregate } from './region-mapping-max-aggregate.output';

@ObjectType()
export class RegionMappingGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    regionId!: string;

    @Field(() => String, {nullable:false})
    city!: string;

    @Field(() => String, {nullable:false})
    country!: string;

    @Field(() => CloudProvider, {nullable:false})
    provider!: keyof typeof CloudProvider;

    @Field(() => GraphQLJSON, {nullable:true})
    variant?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

    @Field(() => RegionMappingCountAggregate, {nullable:true})
    _count?: RegionMappingCountAggregate;

    @Field(() => RegionMappingAvgAggregate, {nullable:true})
    _avg?: RegionMappingAvgAggregate;

    @Field(() => RegionMappingSumAggregate, {nullable:true})
    _sum?: RegionMappingSumAggregate;

    @Field(() => RegionMappingMinAggregate, {nullable:true})
    _min?: RegionMappingMinAggregate;

    @Field(() => RegionMappingMaxAggregate, {nullable:true})
    _max?: RegionMappingMaxAggregate;
}
