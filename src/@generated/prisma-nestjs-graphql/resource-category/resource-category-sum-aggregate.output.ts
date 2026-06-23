import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class ResourceCategorySumAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;
}
