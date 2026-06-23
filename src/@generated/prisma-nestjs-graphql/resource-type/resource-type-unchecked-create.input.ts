import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import * as Validator from 'class-validator';
import { JobInfoUncheckedCreateNestedManyWithoutResourceTypeInput } from '../job-info/job-info-unchecked-create-nested-many-without-resource-type.input';

@InputType()
export class ResourceTypeUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => String, {nullable:false})
    @Validator.IsOptional()
    @Validator.IsString()
    name!: string;

    @Field(() => String, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsString()
    label?: string;

    @Field(() => Int, {nullable:false})
    @Validator.IsNotEmpty()
    @Validator.IsNumber()
    categoryId!: number;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    @Validator.IsOptional()
    @Validator.IsDate()
    updatedAt?: Date | string;

    @Field(() => JobInfoUncheckedCreateNestedManyWithoutResourceTypeInput, {nullable:true})
    jobInfo?: JobInfoUncheckedCreateNestedManyWithoutResourceTypeInput;
}
