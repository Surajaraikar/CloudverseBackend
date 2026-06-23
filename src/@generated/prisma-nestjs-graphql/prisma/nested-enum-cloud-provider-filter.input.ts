import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudProvider } from './cloud-provider.enum';

@InputType()
export class NestedEnumCloudProviderFilter {

    @Field(() => CloudProvider, {nullable:true})
    equals?: keyof typeof CloudProvider;

    @Field(() => [CloudProvider], {nullable:true})
    in?: Array<keyof typeof CloudProvider>;

    @Field(() => [CloudProvider], {nullable:true})
    notIn?: Array<keyof typeof CloudProvider>;

    @Field(() => NestedEnumCloudProviderFilter, {nullable:true})
    not?: NestedEnumCloudProviderFilter;
}
