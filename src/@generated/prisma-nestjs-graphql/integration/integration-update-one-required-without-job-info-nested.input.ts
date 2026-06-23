import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationCreateWithoutJobInfoInput } from './integration-create-without-job-info.input';
import { Type } from 'class-transformer';
import { IntegrationCreateOrConnectWithoutJobInfoInput } from './integration-create-or-connect-without-job-info.input';
import { IntegrationUpsertWithoutJobInfoInput } from './integration-upsert-without-job-info.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { IntegrationUpdateWithoutJobInfoInput } from './integration-update-without-job-info.input';

@InputType()
export class IntegrationUpdateOneRequiredWithoutJobInfoNestedInput {

    @Field(() => IntegrationCreateWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationCreateWithoutJobInfoInput)
    create?: IntegrationCreateWithoutJobInfoInput;

    @Field(() => IntegrationCreateOrConnectWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: IntegrationCreateOrConnectWithoutJobInfoInput;

    @Field(() => IntegrationUpsertWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationUpsertWithoutJobInfoInput)
    upsert?: IntegrationUpsertWithoutJobInfoInput;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    @Type(() => IntegrationWhereUniqueInput)
    connect?: IntegrationWhereUniqueInput;

    @Field(() => IntegrationUpdateWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationUpdateWithoutJobInfoInput)
    update?: IntegrationUpdateWithoutJobInfoInput;
}
