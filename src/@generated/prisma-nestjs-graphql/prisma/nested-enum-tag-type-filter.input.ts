import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagType } from './tag-type.enum';

@InputType()
export class NestedEnumTagTypeFilter {

    @Field(() => TagType, {nullable:true})
    equals?: keyof typeof TagType;

    @Field(() => [TagType], {nullable:true})
    in?: Array<keyof typeof TagType>;

    @Field(() => [TagType], {nullable:true})
    notIn?: Array<keyof typeof TagType>;

    @Field(() => NestedEnumTagTypeFilter, {nullable:true})
    not?: NestedEnumTagTypeFilter;
}
