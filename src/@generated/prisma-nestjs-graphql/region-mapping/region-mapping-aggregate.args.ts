import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereInput } from './region-mapping-where.input';
import { Type } from 'class-transformer';
import { RegionMappingOrderByWithRelationInput } from './region-mapping-order-by-with-relation.input';
import { RegionMappingWhereUniqueInput } from './region-mapping-where-unique.input';
import { Int } from '@nestjs/graphql';
import { RegionMappingCountAggregateInput } from './region-mapping-count-aggregate.input';
import { RegionMappingAvgAggregateInput } from './region-mapping-avg-aggregate.input';
import { RegionMappingSumAggregateInput } from './region-mapping-sum-aggregate.input';
import { RegionMappingMinAggregateInput } from './region-mapping-min-aggregate.input';
import { RegionMappingMaxAggregateInput } from './region-mapping-max-aggregate.input';

@ArgsType()
export class RegionMappingAggregateArgs {

    @Field(() => RegionMappingWhereInput, {nullable:true})
    @Type(() => RegionMappingWhereInput)
    where?: RegionMappingWhereInput;

    @Field(() => [RegionMappingOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<RegionMappingOrderByWithRelationInput>;

    @Field(() => RegionMappingWhereUniqueInput, {nullable:true})
    cursor?: RegionMappingWhereUniqueInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => RegionMappingCountAggregateInput, {nullable:true})
    _count?: RegionMappingCountAggregateInput;

    @Field(() => RegionMappingAvgAggregateInput, {nullable:true})
    _avg?: RegionMappingAvgAggregateInput;

    @Field(() => RegionMappingSumAggregateInput, {nullable:true})
    _sum?: RegionMappingSumAggregateInput;

    @Field(() => RegionMappingMinAggregateInput, {nullable:true})
    _min?: RegionMappingMinAggregateInput;

    @Field(() => RegionMappingMaxAggregateInput, {nullable:true})
    _max?: RegionMappingMaxAggregateInput;
}
