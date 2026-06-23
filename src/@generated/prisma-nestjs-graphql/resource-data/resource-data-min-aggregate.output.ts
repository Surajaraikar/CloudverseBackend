import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { ResourceDataState } from '../prisma/resource-data-state.enum';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class ResourceDataMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    cloudId?: string;

    @Field(() => String, {nullable:true})
    name?: string;

    @Field(() => Int, {nullable:true})
    jobInfoId?: number;

    @Field(() => Boolean, {nullable:true})
    isDeleted?: boolean;

    @Field(() => ResourceDataState, {nullable:true})
    resourceState?: keyof typeof ResourceDataState;

    @Field(() => Date, {nullable:true})
    resourceCreatedTime?: Date | string;

    @Field(() => String, {nullable:true})
    regionId?: string;

    @Field(() => String, {nullable:true})
    zoneId?: string;

    @Field(() => Int, {nullable:true})
    createdBy?: number;

    @Field(() => Int, {nullable:true})
    updatedBy?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => Float, {nullable:true})
    accruedCost?: number;
}
