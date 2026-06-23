import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationUpdateWithoutJobInfoInput } from './integration-update-without-job-info.input';
import { Type } from 'class-transformer';
import { IntegrationCreateWithoutJobInfoInput } from './integration-create-without-job-info.input';

@InputType()
export class IntegrationUpsertWithoutJobInfoInput {

    @Field(() => IntegrationUpdateWithoutJobInfoInput, {nullable:false})
    @Type(() => IntegrationUpdateWithoutJobInfoInput)
    update!: IntegrationUpdateWithoutJobInfoInput;

    @Field(() => IntegrationCreateWithoutJobInfoInput, {nullable:false})
    @Type(() => IntegrationCreateWithoutJobInfoInput)
    create!: IntegrationCreateWithoutJobInfoInput;
}
