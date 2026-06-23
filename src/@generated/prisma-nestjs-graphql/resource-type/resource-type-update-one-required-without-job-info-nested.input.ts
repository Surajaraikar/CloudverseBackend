import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeCreateWithoutJobInfoInput } from './resource-type-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateOrConnectWithoutJobInfoInput } from './resource-type-create-or-connect-without-job-info.input';
import { ResourceTypeUpsertWithoutJobInfoInput } from './resource-type-upsert-without-job-info.input';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { ResourceTypeUpdateWithoutJobInfoInput } from './resource-type-update-without-job-info.input';

@InputType()
export class ResourceTypeUpdateOneRequiredWithoutJobInfoNestedInput {

    @Field(() => ResourceTypeCreateWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeCreateWithoutJobInfoInput)
    create?: ResourceTypeCreateWithoutJobInfoInput;

    @Field(() => ResourceTypeCreateOrConnectWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: ResourceTypeCreateOrConnectWithoutJobInfoInput;

    @Field(() => ResourceTypeUpsertWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeUpsertWithoutJobInfoInput)
    upsert?: ResourceTypeUpsertWithoutJobInfoInput;

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:true})
    @Type(() => ResourceTypeWhereUniqueInput)
    connect?: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeUpdateWithoutJobInfoInput, {nullable:true})
    @Type(() => ResourceTypeUpdateWithoutJobInfoInput)
    update?: ResourceTypeUpdateWithoutJobInfoInput;
}
