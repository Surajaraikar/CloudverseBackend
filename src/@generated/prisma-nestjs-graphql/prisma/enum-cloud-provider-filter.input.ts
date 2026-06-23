import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudProvider } from './cloud-provider.enum';
import { NestedEnumCloudProviderFilter } from './nested-enum-cloud-provider-filter.input';

@InputType()
export class EnumCloudProviderFilter {

    @Field(() => CloudProvider, {nullable:true})
    equals?: keyof typeof CloudProvider;

    @Field(() => [CloudProvider], {nullable:true})
    in?: Array<keyof typeof CloudProvider>;

    @Field(() => [CloudProvider], {nullable:true})
    notIn?: Array<keyof typeof CloudProvider>;

    @Field(() => NestedEnumCloudProviderFilter, {nullable:true})
    not?: NestedEnumCloudProviderFilter;
}
