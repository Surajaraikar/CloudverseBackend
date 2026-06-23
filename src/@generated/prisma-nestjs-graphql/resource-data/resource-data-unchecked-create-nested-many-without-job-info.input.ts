import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutJobInfoInput } from './resource-data-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutJobInfoInput } from './resource-data-create-or-connect-without-job-info.input';
import { ResourceDataCreateManyJobInfoInputEnvelope } from './resource-data-create-many-job-info-input-envelope.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@InputType()
export class ResourceDataUncheckedCreateNestedManyWithoutJobInfoInput {

    @Field(() => [ResourceDataCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataCreateWithoutJobInfoInput)
    create?: Array<ResourceDataCreateWithoutJobInfoInput>;

    @Field(() => [ResourceDataCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceDataCreateOrConnectWithoutJobInfoInput>;

    @Field(() => ResourceDataCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceDataCreateManyJobInfoInputEnvelope)
    createMany?: ResourceDataCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: Array<ResourceDataWhereUniqueInput>;
}
