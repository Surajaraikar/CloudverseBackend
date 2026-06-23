import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateWithoutJobInfoInput } from './resource-data-create-without-job-info.input';

@InputType()
export class ResourceDataCreateOrConnectWithoutJobInfoInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceDataCreateWithoutJobInfoInput)
    create!: ResourceDataCreateWithoutJobInfoInput;
}
