import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ProductAssetType } from '../prisma/product-asset-type.enum';
import { ProductMappingCountAggregate } from './product-mapping-count-aggregate.output';
import { ProductMappingAvgAggregate } from './product-mapping-avg-aggregate.output';
import { ProductMappingSumAggregate } from './product-mapping-sum-aggregate.output';
import { ProductMappingMinAggregate } from './product-mapping-min-aggregate.output';
import { ProductMappingMaxAggregate } from './product-mapping-max-aggregate.output';

@ObjectType()
export class ProductMappingGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    resourceDataId!: number;

    @Field(() => Int, {nullable:false})
    orgId!: number;

    @Field(() => Int, {nullable:false})
    productId!: number;

    @Field(() => String, {nullable:false})
    productName!: string;

    @Field(() => ProductAssetType, {nullable:false})
    assetType!: keyof typeof ProductAssetType;

    @Field(() => Int, {nullable:false})
    percentValue!: number;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Boolean, {nullable:false})
    isDeleted!: boolean;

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
