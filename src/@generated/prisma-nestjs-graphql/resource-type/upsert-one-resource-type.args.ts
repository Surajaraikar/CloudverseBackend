import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeWhereUniqueInput } from './resource-type-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceTypeCreateInput } from './resource-type-create.input';
import { ResourceTypeUpdateInput } from './resource-type-update.input';

@ArgsType()
export class UpsertOneResourceTypeArgs {

    @Field(() => ResourceTypeWhereUniqueInput, {nullable:false})
    @Type(() => ResourceTypeWhereUniqueInput)
    where!: ResourceTypeWhereUniqueInput;

    @Field(() => ResourceTypeCreateInput, {nullable:false})
    @Type(() => ResourceTypeCreateInput)
    create!: ResourceTypeCreateInput;

    @Field(() => ResourceTypeUpdateInput, {nullable:false})
    @Type(() => ResourceTypeUpdateInput)
    update!: ResourceTypeUpdateInput;
}
