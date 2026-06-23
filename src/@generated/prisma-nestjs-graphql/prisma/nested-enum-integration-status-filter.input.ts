import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationStatus } from './integration-status.enum';

@InputType()
export class NestedEnumIntegrationStatusFilter {

    @Field(() => IntegrationStatus, {nullable:true})
    equals?: keyof typeof IntegrationStatus;

    @Field(() => [IntegrationStatus], {nullable:true})
    in?: Array<keyof typeof IntegrationStatus>;

    @Field(() => [IntegrationStatus], {nullable:true})
    notIn?: Array<keyof typeof IntegrationStatus>;

    @Field(() => NestedEnumIntegrationStatusFilter, {nullable:true})
    not?: NestedEnumIntegrationStatusFilter;
}
