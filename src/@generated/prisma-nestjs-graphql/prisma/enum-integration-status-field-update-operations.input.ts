import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntegrationStatus } from './integration-status.enum';

@InputType()
export class EnumIntegrationStatusFieldUpdateOperationsInput {

    @Field(() => IntegrationStatus, {nullable:true})
    set?: keyof typeof IntegrationStatus;
}
