import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceTypeArgs {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;
}
