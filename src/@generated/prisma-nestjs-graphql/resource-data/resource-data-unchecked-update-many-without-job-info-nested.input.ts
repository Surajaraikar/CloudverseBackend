import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataCreateWithoutJobInfoInput } from './resource-data-create-without-job-info.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateOrConnectWithoutJobInfoInput } from './resource-data-create-or-connect-without-job-info.input';
import { ResourceDataUpsertWithWhereUniqueWithoutJobInfoInput } from './resource-data-upsert-with-where-unique-without-job-info.input';
import { ResourceDataCreateManyJobInfoInputEnvelope } from './resource-data-create-many-job-info-input-envelope.input';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { ResourceDataUpdateWithWhereUniqueWithoutJobInfoInput } from './resource-data-update-with-where-unique-without-job-info.input';
import { ResourceDataUpdateManyWithWhereWithoutJobInfoInput } from './resource-data-update-many-with-where-without-job-info.input';
import { ResourceDataScalarWhereInput } from './resource-data-scalar-where.input';

@InputType()
export class ResourceDataUncheckedUpdateManyWithoutJobInfoNestedInput {

    @Field(() => [ResourceDataCreateWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataCreateWithoutJobInfoInput)
    create?: Array<ResourceDataCreateWithoutJobInfoInput>;

    @Field(() => [ResourceDataCreateOrConnectWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: Array<ResourceDataCreateOrConnectWithoutJobInfoInput>;

    @Field(() => [ResourceDataUpsertWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataUpsertWithWhereUniqueWithoutJobInfoInput)
    upsert?: Array<ResourceDataUpsertWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => ResourceDataCreateManyJobInfoInputEnvelope, {nullable:true})
    @Type(() => ResourceDataCreateManyJobInfoInputEnvelope)
    createMany?: ResourceDataCreateManyJobInfoInputEnvelope;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    set?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    disconnect?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    delete?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataWhereUniqueInput], {nullable:true})
    @Type(() => ResourceDataWhereUniqueInput)
    connect?: Array<ResourceDataWhereUniqueInput>;

    @Field(() => [ResourceDataUpdateWithWhereUniqueWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataUpdateWithWhereUniqueWithoutJobInfoInput)
    update?: Array<ResourceDataUpdateWithWhereUniqueWithoutJobInfoInput>;

    @Field(() => [ResourceDataUpdateManyWithWhereWithoutJobInfoInput], {nullable:true})
    @Type(() => ResourceDataUpdateManyWithWhereWithoutJobInfoInput)
    updateMany?: Array<ResourceDataUpdateManyWithWhereWithoutJobInfoInput>;

    @Field(() => [ResourceDataScalarWhereInput], {nullable:true})
    @Type(() => ResourceDataScalarWhereInput)
    deleteMany?: Array<ResourceDataScalarWhereInput>;
}
