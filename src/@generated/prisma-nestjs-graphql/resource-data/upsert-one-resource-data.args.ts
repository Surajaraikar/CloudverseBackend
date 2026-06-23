import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';
import { Type } from 'class-transformer';
import { ResourceDataCreateInput } from './resource-data-create.input';
import { ResourceDataUpdateInput } from './resource-data-update.input';

@ArgsType()
export class UpsertOneResourceDataArgs {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;

    @Field(() => ResourceDataCreateInput, {nullable:false})
    @Type(() => ResourceDataCreateInput)
    create!: ResourceDataCreateInput;

    @Field(() => ResourceDataUpdateInput, {nullable:false})
    @Type(() => ResourceDataUpdateInput)
    update!: ResourceDataUpdateInput;
}
