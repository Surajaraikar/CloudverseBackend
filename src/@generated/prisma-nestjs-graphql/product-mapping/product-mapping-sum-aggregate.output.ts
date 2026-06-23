import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class ProductMappingSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    resourceDataId?: number;

    @Field(() => Int, {nullable:true})
    orgId?: number;

    @Field(() => Int, {nullable:true})
    productId?: number;

    @Field(() => Int, {nullable:true})
    percentValue?: number;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;
}
