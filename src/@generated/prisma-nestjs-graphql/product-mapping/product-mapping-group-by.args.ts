import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ProductMappingWhereInput } from './product-mapping-where.input';
import { Type } from 'class-transformer';
import { ProductMappingOrderByWithAggregationInput } from './product-mapping-order-by-with-aggregation.input';
import { ProductMappingScalarFieldEnum } from './product-mapping-scalar-field.enum';
import { ProductMappingScalarWhereWithAggregatesInput } from './product-mapping-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { ProductMappingCountAggregateInput } from './product-mapping-count-aggregate.input';
import { ProductMappingAvgAggregateInput } from './product-mapping-avg-aggregate.input';
import { ProductMappingSumAggregateInput } from './product-mapping-sum-aggregate.input';
import { ProductMappingMinAggregateInput } from './product-mapping-min-aggregate.input';
import { ProductMappingMaxAggregateInput } from './product-mapping-max-aggregate.input';

@ArgsType()
export class ProductMappingGroupByArgs {

    @Field(() => ProductMappingWhereInput, {nullable:true})
    @Type(() => ProductMappingWhereInput)
    where?: ProductMappingWhereInput;

    @Field(() => [ProductMappingOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<ProductMappingOrderByWithAggregationInput>;

    @Field(() => [ProductMappingScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof ProductMappingScalarFieldEnum>;

    @Field(() => ProductMappingScalarWhereWithAggregatesInput, {nullable:true})
    having?: ProductMappingScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => ProductMappingCountAggregateInput, {nullable:true})
    _count?: ProductMappingCountAggregateInput;

    @Field(() => ProductMappingAvgAggregateInput, {nullable:true})
    _avg?: ProductMappingAvgAggregateInput;

    @Field(() => ProductMappingSumAggregateInput, {nullable:true})
    _sum?: ProductMappingSumAggregateInput;

    @Field(() => ProductMappingMinAggregateInput, {nullable:true})
    _min?: ProductMappingMinAggregateInput;

    @Field(() => ProductMappingMaxAggregateInput, {nullable:true})
    _max?: ProductMappingMaxAggregateInput;
}
