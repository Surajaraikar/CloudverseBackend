import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from './resource-data-where.input';

@InputType()
export class ResourceDataListRelationFilter {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    every?: ResourceDataWhereInput;

    @Field(() => ResourceDataWhereInput, {nullable:true})
    some?: ResourceDataWhereInput;

    @Field(() => ResourceDataWhereInput, {nullable:true})
    none?: ResourceDataWhereInput;
}
