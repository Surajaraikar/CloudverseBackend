import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { JobInfoIntegrationIdResourceTypeIdCompoundUniqueInput } from './job-info-integration-id-resource-type-id-compound-unique.input';

@InputType()
export class JobInfoWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => JobInfoIntegrationIdResourceTypeIdCompoundUniqueInput, {nullable:true})
    integrationId_resourceTypeId?: JobInfoIntegrationIdResourceTypeIdCompoundUniqueInput;
}
