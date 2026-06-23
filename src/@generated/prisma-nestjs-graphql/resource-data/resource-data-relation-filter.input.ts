import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from './resource-data-where.input';

@InputType()
export class ResourceDataRelationFilter {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    is?: ResourceDataWhereInput;

    @Field(() => ResourceDataWhereInput, {nullable:true})
    isNot?: ResourceDataWhereInput;
}
