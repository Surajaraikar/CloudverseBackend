import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoCreateWithoutResourceDataInput } from './job-info-create-without-resource-data.input';
import { Type } from 'class-transformer';
import { JobInfoCreateOrConnectWithoutResourceDataInput } from './job-info-create-or-connect-without-resource-data.input';
import { JobInfoUpsertWithoutResourceDataInput } from './job-info-upsert-without-resource-data.input';
import { JobInfoWhereUniqueInput } from './job-info-where-unique.input';
import { JobInfoUpdateWithoutResourceDataInput } from './job-info-update-without-resource-data.input';

@InputType()
export class JobInfoUpdateOneRequiredWithoutResourceDataNestedInput {

    @Field(() => JobInfoCreateWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoCreateWithoutResourceDataInput)
    create?: JobInfoCreateWithoutResourceDataInput;

    @Field(() => JobInfoCreateOrConnectWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoCreateOrConnectWithoutResourceDataInput)
    connectOrCreate?: JobInfoCreateOrConnectWithoutResourceDataInput;

    @Field(() => JobInfoUpsertWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoUpsertWithoutResourceDataInput)
    upsert?: JobInfoUpsertWithoutResourceDataInput;

    @Field(() => JobInfoWhereUniqueInput, {nullable:true})
    @Type(() => JobInfoWhereUniqueInput)
    connect?: JobInfoWhereUniqueInput;

    @Field(() => JobInfoUpdateWithoutResourceDataInput, {nullable:true})
    @Type(() => JobInfoUpdateWithoutResourceDataInput)
    update?: JobInfoUpdateWithoutResourceDataInput;
}
