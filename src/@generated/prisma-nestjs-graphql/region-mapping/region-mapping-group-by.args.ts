import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { RegionMappingWhereInput } from './region-mapping-where.input';
import { Type } from 'class-transformer';
import { RegionMappingOrderByWithAggregationInput } from './region-mapping-order-by-with-aggregation.input';
import { RegionMappingScalarFieldEnum } from './region-mapping-scalar-field.enum';
import { RegionMappingScalarWhereWithAggregatesInput } from './region-mapping-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { RegionMappingCountAggregateInput } from './region-mapping-count-aggregate.input';
import { RegionMappingAvgAggregateInput } from './region-mapping-avg-aggregate.input';
import { RegionMappingSumAggregateInput } from './region-mapping-sum-aggregate.input';
import { RegionMappingMinAggregateInput } from './region-mapping-min-aggregate.input';
import { RegionMappingMaxAggregateInput } from './region-mapping-max-aggregate.input';

@ArgsType()
export class RegionMappingGroupByArgs {

    @Field(() => RegionMappingWhereInput, {nullable:true})
    @Type(() => RegionMappingWhereInput)
    where?: RegionMappingWhereInput;

    @Field(() => [RegionMappingOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<RegionMappingOrderByWithAggregationInput>;

    @Field(() => [RegionMappingScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof RegionMappingScalarFieldEnum>;

    @Field(() => RegionMappingScalarWhereWithAggregatesInput, {nullable:true})
    having?: RegionMappingScalarWhereWithAggregatesInput;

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
