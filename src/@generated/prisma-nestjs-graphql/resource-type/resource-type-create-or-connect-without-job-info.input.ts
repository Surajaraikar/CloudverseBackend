import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateWithoutJobInfoInput } from './resource-type-create-without-job-info.input';

@InputType()
export class ResourceTypeCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceTypeCreateWithoutJobInfoInput)
    create!: ResourceTypeCreateWithoutJobInfoInput;
}
