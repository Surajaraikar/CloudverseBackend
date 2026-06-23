import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeCreateWithoutJobInfoInput } from './resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateOrConnectWithoutJobInfoInput } from './resource-type-create-or-connect-without-job-info.input';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';

@InputType()
export class ResourceTypeCreateNestedOneWithoutJobInfoInput {

    @Field(() => ResourceTypeCreateWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeCreateWithoutJobInfoInput)
    create?: ResourceTypeCreateWithoutJobInfoInput;

    @Field(() => ResourceTypeCreateOrConnectWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: ResourceTypeCreateOrConnectWithoutJobInfoInput;

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    connect?: ResourceTypeWhereUniqueInput;
}
