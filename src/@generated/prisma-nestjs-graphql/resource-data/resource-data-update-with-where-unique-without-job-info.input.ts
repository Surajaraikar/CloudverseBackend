import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataUpdateWithoutJobInfoInput } from './resource-data-update-without-job-info.input';

@InputType()
export class ResourceDataUpdateWithWhereUniqueWithoutJobInfoInput {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => ResourceDataUpdateWithoutJobInfoInput)
    data!: ResourceDataUpdateWithoutJobInfoInput;
}
