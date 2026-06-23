import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationMethod } from './integration-method.enum';

@InputType()
export class NestedEnumIntegrationMethodFilter {

    @Field(() => IntegrationMethod, {nullable:true})
    equals?: keyof typeof IntegrationMethod;

    @Field(() => [IntegrationMethod], {nullable:true})
    in?: Array<keyof typeof IntegrationMethod>;

    @Field(() => [IntegrationMethod], {nullable:true})
    notIn?: Array<keyof typeof IntegrationMethod>;

    @Field(() => NestedEnumIntegrationMethodFilter, {nullable:true})
    not?: NestedEnumIntegrationMethodFilter;
}
