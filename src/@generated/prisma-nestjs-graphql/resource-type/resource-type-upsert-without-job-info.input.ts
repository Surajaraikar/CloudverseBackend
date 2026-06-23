import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeUpdateWithoutJobInfoInput } from './resource-type-update-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateWithoutJobInfoInput } from './resource-type-create-without-job-info.input';

@InputType()
export class ResourceTypeUpsertWithoutJobInfoInput {

    @Field(() => ResourceTypeUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceTypeUpdateWithoutJobInfoInput)
    update!: ResourceTypeUpdateWithoutJobInfoInput;

    @Field(() => ResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceTypeCreateWithoutJobInfoInput)
    create!: ResourceTypeCreateWithoutJobInfoInput;
}
