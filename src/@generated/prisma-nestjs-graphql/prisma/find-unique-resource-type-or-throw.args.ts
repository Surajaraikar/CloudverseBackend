import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from '../resource-type/resource-type-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceTypeOrThrowArgs {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;
}
