import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceTypeInput } from './job-info-create-without-resource-type.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceTypeInput } from './job-info-create-or-connect-without-resource-type.input';
import { JobInfoUpsertWithWhereUniqueWithoutResourceTypeInput } from './job-info-upsert-with-where-unique-without-resource-type.input';
import { JobInfoCreateManyResourceTypeInputEnvelope } from './job-info-create-many-resource-type-input-envelope.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithWhereUniqueWithoutResourceTypeInput } from './job-info-update-with-where-unique-without-resource-type.input';
import { JobInfoUpdateManyWithWhereWithoutResourceTypeInput } from './job-info-update-many-with-where-without-resource-type.input';
import { JobInfoScalarWhereInput } from './job-info-scalar-where.input';

@InputType()
export class JobInfoUncheckedUpdateManyWithoutResourceTypeNestedInput {

    @Field(() => [JobInfoCreateWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceTypeInput)
    create?: Array<JobInfoCreateWithoutResourceTypeInput>;

    @Field(() => [JobInfoCreateOrConnectWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceTypeInput)
    connectOrCreate?: Array<JobInfoCreateOrConnectWithoutResourceTypeInput>;

    @Field(() => [JobInfoUpsertWithWhereUniqueWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoUpsertWithWhereUniqueWithoutResourceTypeInput)
    upsert?: Array<JobInfoUpsertWithWhereUniqueWithoutResourceTypeInput>;

    @Field(() => JobInfoCreateManyResourceTypeInputEnvelope, {nullable:true})
    @Type(() => JobInfoCreateManyResourceTypeInputEnvelope)
    createMany?: JobInfoCreateManyResourceTypeInputEnvelope;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    set?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    disconnect?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    delete?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoWhereUniqueInput], {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: Array<JobInfoWhereUniqueInput>;

    @Field(() => [JobInfoUpdateWithWhereUniqueWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoUpdateWithWhereUniqueWithoutResourceTypeInput)
    update?: Array<JobInfoUpdateWithWhereUniqueWithoutResourceTypeInput>;

    @Field(() => [JobInfoUpdateManyWithWhereWithoutResourceTypeInput], {nullable:true})
    @Type(() => JobInfoUpdateManyWithWhereWithoutResourceTypeInput)
    updateMany?: Array<JobInfoUpdateManyWithWhereWithoutResourceTypeInput>;

    @Field(() => [JobInfoScalarWhereInput], {nullable:true})
    @Type(() => JobInfoScalarWhereInput)
    deleteMany?: Array<JobInfoScalarWhereInput>;
}
