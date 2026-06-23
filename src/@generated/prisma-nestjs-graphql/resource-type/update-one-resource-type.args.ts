import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeUpdateInput } from './resource-type-update.input';
import { Type } from 'class-transformer';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';

@ArgsType()
export class UpdateOneResourceTypeArgs {

    @Field(() => ResourceTypeUpdateInput, {nullable:false})
    @Type(() => ResourceTypeUpdateInput)
    data!: ResourceTypeUpdateInput;

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;
}
