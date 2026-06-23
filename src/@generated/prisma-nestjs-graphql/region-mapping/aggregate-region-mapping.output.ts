import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { RegionMappingCountAggregate } from './region-mapping-count-aggregate.output';
import { RegionMappingAvgAggregate } from './region-mapping-avg-aggregate.output';
import { RegionMappingSumAggregate } from './region-mapping-sum-aggregate.output';
import { RegionMappingMinAggregate } from './region-mapping-min-aggregate.output';
import { RegionMappingMaxAggregate } from './region-mapping-max-aggregate.output';

@ObjectType()
export class AggregateRegionMapping {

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
