import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { GraphQLJSON } from 'graphql-type-json';
import { ResourceDataState } from '../prisma/resource-data-state.enum';
import { HideField } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@InputType()
export class ResourceDataCreateManyInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsString()
    cloudId!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @Field(() => Int, {nullable:false})
    jobInfoId!: number;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => Boolean, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsBoolean()
    isDeleted?: boolean;

    @Field(() => ResourceDataState, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsEnum(ResourceDataState)
    resourceState?: keyof typeof ResourceDataState;

    @HideField()
    resourceCreatedTime?: Date | string;

    @HideField()
    regionId?: string;

    @HideField()
    zoneId?: string;

    @HideField()
    createdBy?: number;

    @HideField()
    updatedBy?: number;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;

    @HideField()
    accruedCost?: number;
}
