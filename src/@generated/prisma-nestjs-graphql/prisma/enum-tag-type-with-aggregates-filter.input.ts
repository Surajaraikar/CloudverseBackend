import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagType } from './tag-type.enum';
import { NestedEnumTagTypeWithAggregatesFilter } from './nested-enum-tag-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumTagTypeFilter } from './nested-enum-tag-type-filter.input';

@InputType()
export class EnumTagTypeWithAggregatesFilter {

    @Field(() => TagType, {nullable:true})
    equals?: keyof typeof TagType;

    @Field(() => [TagType], {nullable:true})
    in?: Array<keyof typeof TagType>;

    @Field(() => [TagType], {nullable:true})
    notIn?: Array<keyof typeof TagType>;

    @Field(() => NestedEnumTagTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumTagTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumTagTypeFilter, {nullable:true})
    _min?: NestedEnumTagTypeFilter;

    @Field(() => NestedEnumTagTypeFilter, {nullable:true})
    _max?: NestedEnumTagTypeFilter;
}
