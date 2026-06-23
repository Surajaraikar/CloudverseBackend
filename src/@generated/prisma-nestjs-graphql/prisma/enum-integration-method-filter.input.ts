import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationMethod } from './integration-method.enum';
import { NestedEnumIntegrationMethodFilter } from './nested-enum-integration-method-filter.input';

@InputType()
export class EnumIntegrationMethodFilter {

    @Field(() => IntegrationMethod, {nullable:true})
    equals?: keyof typeof IntegrationMethod;

    @Field(() => [IntegrationMethod], {nullable:true})
    in?: Array<keyof typeof IntegrationMethod>;

    @Field(() => [IntegrationMethod], {nullable:true})
    notIn?: Array<keyof typeof IntegrationMethod>;

    @Field(() => NestedEnumIntegrationMethodFilter, {nullable:true})
    not?: NestedEnumIntegrationMethodFilter;
}
