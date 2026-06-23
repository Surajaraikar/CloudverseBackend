import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataUpdateManyMutationInput } from './resource-data-update-many-mutation.input';
import { Type } from 'class-transformer';
import { ResourceDataWhereInput } from './resource-data-where.input';

@ArgsType()
export class UpdateManyResourceDataArgs {

    @Field(() => ResourceDataUpdateManyMutationInput, {nullable:false})
    @Type(() => ResourceDataUpdateManyMutationInput)
    data!: ResourceDataUpdateManyMutationInput;

    @Field(() => ResourceDataWhereInput, {nullable:true})
    @Type(() => ResourceDataWhereInput)
    where?: ResourceDataWhereInput;
}
