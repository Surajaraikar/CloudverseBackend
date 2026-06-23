import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationStatus } from './integration-status.enum';
import { NestedEnumIntegrationStatusFilter } from './nested-enum-integration-status-filter.input';

@InputType()
export class EnumIntegrationStatusFilter {

    @Field(() => IntegrationStatus, {nullable:true})
    equals?: keyof typeof IntegrationStatus;

    @Field(() => [IntegrationStatus], {nullable:true})
    in?: Array<keyof typeof IntegrationStatus>;

    @Field(() => [IntegrationStatus], {nullable:true})
    notIn?: Array<keyof typeof IntegrationStatus>;

    @Field(() => NestedEnumIntegrationStatusFilter, {nullable:true})
    not?: NestedEnumIntegrationStatusFilter;
}
