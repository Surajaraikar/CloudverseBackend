import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ResourceDataSumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Float, {nullable:true})
    accruedCost?: number;
}
