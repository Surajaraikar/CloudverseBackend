import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ProductMappingCountAggregate } from './product-mapping-count-aggregate.output';
import { ProductMappingAvgAggregate } from './product-mapping-avg-aggregate.output';
import { ProductMappingSumAggregate } from './product-mapping-sum-aggregate.output';
import { ProductMappingMinAggregate } from './product-mapping-min-aggregate.output';
import { ProductMappingMaxAggregate } from './product-mapping-max-aggregate.output';

@ObjectType()
export class AggregateProductMapping {

    @Field(() => ProductMappingCountAggregate, {nullable:true})
    _count?: ProductMappingCountAggregate;

    @Field(() => ProductMappingAvgAggregate, {nullable:true})
    _avg?: ProductMappingAvgAggregate;

    @Field(() => ProductMappingSumAggregate, {nullable:true})
    _sum?: ProductMappingSumAggregate;

    @Field(() => ProductMappingMinAggregate, {nullable:true})
    _min?: ProductMappingMinAggregate;

    @Field(() => ProductMappingMaxAggregate, {nullable:true})
    _max?: ProductMappingMaxAggregate;
}
