import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class ResourceCategoryWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;
}
