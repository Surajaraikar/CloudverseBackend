import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationWhereUniqueInput } from './integration-where-unique.input';
import { Type } from 'class-transformer';
import { IntegrationCreateWithoutJobInfoInput } from './integration-create-without-job-info.input';

@InputType()
export class IntegrationCreateOrConnectWithoutJobInfoInput {

    @Field(() => IntegrationWhereUniqueInput, {nullable:false})
    @Type(() => IntegrationWhereUniqueInput)
    where!: IntegrationWhereUniqueInput;

    @Field(() => IntegrationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => IntegrationCreateWithoutJobInfoInput)
    create!: IntegrationCreateWithoutJobInfoInput;
}
