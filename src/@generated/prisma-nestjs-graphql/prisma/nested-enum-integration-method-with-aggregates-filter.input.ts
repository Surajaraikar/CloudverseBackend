import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationMethod } from './integration-method.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumIntegrationMethodFilter } from './nested-enum-integration-method-filter.input';

@InputType()
export class NestedEnumIntegrationMethodWithAggregatesFilter {

    @Field(() => IntegrationMethod, {nullable:true})
    equals?: keyof typeof IntegrationMethod;

    @Field(() => [IntegrationMethod], {nullable:true})
    in?: Array<keyof typeof IntegrationMethod>;

    @Field(() => [IntegrationMethod], {nullable:true})
    notIn?: Array<keyof typeof IntegrationMethod>;

    @Field(() => NestedEnumIntegrationMethodWithAggregatesFilter, {nullable:true})
    not?: NestedEnumIntegrationMethodWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumIntegrationMethodFilter, {nullable:true})
    _min?: NestedEnumIntegrationMethodFilter;

    @Field(() => NestedEnumIntegrationMethodFilter, {nullable:true})
    _max?: NestedEnumIntegrationMethodFilter;
}
