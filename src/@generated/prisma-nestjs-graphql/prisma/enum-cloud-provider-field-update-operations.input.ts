import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudProvider } from './cloud-provider.enum';

@InputType()
export class EnumCloudProviderFieldUpdateOperationsInput {

    @Field(() => CloudProvider, {nullable:true})
    set?: keyof typeof CloudProvider;
}
