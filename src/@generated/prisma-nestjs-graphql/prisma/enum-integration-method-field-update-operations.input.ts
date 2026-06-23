import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationMethod } from './integration-method.enum';

@InputType()
export class EnumIntegrationMethodFieldUpdateOperationsInput {

    @Field(() => IntegrationMethod, {nullable:true})
    set?: keyof typeof IntegrationMethod;
}
