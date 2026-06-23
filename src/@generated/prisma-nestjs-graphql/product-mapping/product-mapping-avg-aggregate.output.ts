import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ProductMappingAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    resourceDataId?: number;

    @Field(() => Float, {nullable:true})
    orgId?: number;

    @Field(() => Float, {nullable:true})
    productId?: number;

    @Field(() => Float, {nullable:true})
    percentValue?: number;

    @Field(() => Float, {nullable:true})
    createdBy?: number;

    @Field(() => Float, {nullable:true})
    updatedBy?: number;
}
