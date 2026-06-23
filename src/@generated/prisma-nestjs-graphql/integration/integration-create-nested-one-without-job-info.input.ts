import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationCreateWithoutJobInfoInput } from './integration-create-without-job-info.input';
import { Type } from 'class-transformer';
import { IntegrationCreateOrConnectWithoutJobInfoInput } from './integration-create-or-connect-without-job-info.input';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';

@InputType()
export class IntegrationCreateNestedOneWithoutJobInfoInput {

    @Field(() => IntegrationCreateWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationCreateWithoutJobInfoInput)
    create?: IntegrationCreateWithoutJobInfoInput;

    @Field(() => IntegrationCreateOrConnectWithoutJobInfoInput, {nullable:true})
    @Type(() => IntegrationCreateOrConnectWithoutJobInfoInput)
    connectOrCreate?: IntegrationCreateOrConnectWithoutJobInfoInput;

    @Field(() => IntegrationWhereUniqueInput, {nullable:true})
    @Type(() => IntegrationWhereUniqueInput)
    connect?: IntegrationWhereUniqueInput;
}
