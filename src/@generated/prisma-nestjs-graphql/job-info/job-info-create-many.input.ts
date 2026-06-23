import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobStatus } from '../prisma/job-status.enum';
import { HideField } from '@nestjs/graphql';

@InputType()
export class JobInfoCreateManyInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    name?: string;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    resourceTypeId!: number;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    integrationId!: number;

    @HideField()
    status?: keyof typeof JobStatus;

    @HideField()
    isDeleted?: boolean;

    @HideField()
    createdAt?: Date | string;

    @HideField()
    updatedAt?: Date | string;
}
