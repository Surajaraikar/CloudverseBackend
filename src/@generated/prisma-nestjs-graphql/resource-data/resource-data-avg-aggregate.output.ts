import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ResourceDataAvgAggregate {

    @Field(() => Float, {nullable:true})
    id?: number;

    @Field(() => Float, {nullable:true})
    jobInfoId?: number;

    @Field(() => Float, {nullable:true})
    createdBy?: number;

    @Field(() => Float, {nullable:true})
    updatedBy?: number;

    @Field(() => Float, {nullable:true})
    accruedCost?: number;
}
