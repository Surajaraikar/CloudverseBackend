import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from './resource-type-where.input';

@InputType()
export class ResourceTypeListRelationFilter {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    every?: ResourceTypeWhereInput;

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    some?: ResourceTypeWhereInput;

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    none?: ResourceTypeWhereInput;
}
