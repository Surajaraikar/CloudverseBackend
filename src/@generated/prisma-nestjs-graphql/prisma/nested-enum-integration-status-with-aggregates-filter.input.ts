import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationStatus } from './integration-status.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumIntegrationStatusFilter } from './nested-enum-integration-status-filter.input';

@InputType()
export class NestedEnumIntegrationStatusWithAggregatesFilter {

    @Field(() => IntegrationStatus, {nullable:true})
    equals?: keyof typeof IntegrationStatus;

    @Field(() => [IntegrationStatus], {nullable:true})
    in?: Array<keyof typeof IntegrationStatus>;

    @Field(() => [IntegrationStatus], {nullable:true})
    notIn?: Array<keyof typeof IntegrationStatus>;

    @Field(() => NestedEnumIntegrationStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumIntegrationStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumIntegrationStatusFilter, {nullable:true})
    _min?: NestedEnumIntegrationStatusFilter;

    @Field(() => NestedEnumIntegrationStatusFilter, {nullable:true})
    _max?: NestedEnumIntegrationStatusFilter;
}
