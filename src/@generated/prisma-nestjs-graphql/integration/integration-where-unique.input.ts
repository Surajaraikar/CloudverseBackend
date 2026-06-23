import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class IntegrationWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;
}
