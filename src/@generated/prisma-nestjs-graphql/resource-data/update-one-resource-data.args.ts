import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataUpdateInput } from './resource-data-update.input';
import { Type } from 'class-transformer';
import { ResourceDataWhereUniqueInput } from './resource-data-where-unique.input';

@ArgsType()
export class UpdateOneResourceDataArgs {

    @Field(() => ResourceDataUpdateInput, {nullable:false})
    @Type(() => ResourceDataUpdateInput)
    data!: ResourceDataUpdateInput;

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;
}
