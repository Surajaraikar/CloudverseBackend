import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereInput } from './resource-type-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceTypeArgs {

    @Field(() => ResourceTypeWhereInput, {nullable:true})
    @Type(() => ResourceTypeWhereInput)
    where?: ResourceTypeWhereInput;
}
