import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from './resource-type-where.input';

@InputType()
export class ResourceTypeRelationFilter {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    is?: ResourceTypeWhereInput;

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    isNot?: ResourceTypeWhereInput;
}
