import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagType } from './tag-type.enum';
import { NestedEnumTagTypeFilter } from './nested-enum-tag-type-filter.input';

@InputType()
export class EnumTagTypeFilter {

    @Field(() => TagType, {nullable:true})
    equals?: keyof typeof TagType;

    @Field(() => [TagType], {nullable:true})
    in?: Array<keyof typeof TagType>;

    @Field(() => [TagType], {nullable:true})
    notIn?: Array<keyof typeof TagType>;

    @Field(() => NestedEnumTagTypeFilter, {nullable:true})
    not?: NestedEnumTagTypeFilter;
}
