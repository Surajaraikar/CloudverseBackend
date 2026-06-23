import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataState } from './resource-data-state.enum';
import { NestedEnumResourceDataStateWithAggregatesFilter } from './nested-enum-resource-data-state-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumResourceDataStateFilter } from './nested-enum-resource-data-state-filter.input';

@InputType()
export class EnumResourceDataStateWithAggregatesFilter {

    @Field(() => ResourceDataState, {nullable:true})
    equals?: keyof typeof ResourceDataState;

    @Field(() => [ResourceDataState], {nullable:true})
    in?: Array<keyof typeof ResourceDataState>;

    @Field(() => [ResourceDataState], {nullable:true})
    notIn?: Array<keyof typeof ResourceDataState>;

    @Field(() => NestedEnumResourceDataStateWithAggregatesFilter, {nullable:true})
    not?: NestedEnumResourceDataStateWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumResourceDataStateFilter, {nullable:true})
    _min?: NestedEnumResourceDataStateFilter;

    @Field(() => NestedEnumResourceDataStateFilter, {nullable:true})
    _max?: NestedEnumResourceDataStateFilter;
}
