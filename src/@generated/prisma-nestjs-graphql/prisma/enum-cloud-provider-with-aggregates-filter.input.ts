import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CloudProvider } from './cloud-provider.enum';
import { NestedEnumCloudProviderWithAggregatesFilter } from './nested-enum-cloud-provider-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCloudProviderFilter } from './nested-enum-cloud-provider-filter.input';

@InputType()
export class EnumCloudProviderWithAggregatesFilter {

    @Field(() => CloudProvider, {nullable:true})
    equals?: keyof typeof CloudProvider;

    @Field(() => [CloudProvider], {nullable:true})
    in?: Array<keyof typeof CloudProvider>;

    @Field(() => [CloudProvider], {nullable:true})
    notIn?: Array<keyof typeof CloudProvider>;

    @Field(() => NestedEnumCloudProviderWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCloudProviderWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCloudProviderFilter, {nullable:true})
    _min?: NestedEnumCloudProviderFilter;

    @Field(() => NestedEnumCloudProviderFilter, {nullable:true})
    _max?: NestedEnumCloudProviderFilter;
}
