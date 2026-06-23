import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataState } from './resource-data-state.enum';

@InputType()
export class NestedEnumResourceDataStateFilter {

    @Field(() => ResourceDataState, {nullable:true})
    equals?: keyof typeof ResourceDataState;

    @Field(() => [ResourceDataState], {nullable:true})
    in?: Array<keyof typeof ResourceDataState>;

    @Field(() => [ResourceDataState], {nullable:true})
    notIn?: Array<keyof typeof ResourceDataState>;

    @Field(() => NestedEnumResourceDataStateFilter, {nullable:true})
    not?: NestedEnumResourceDataStateFilter;
}
