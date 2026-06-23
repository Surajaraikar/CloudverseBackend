import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereInput } from './resource-data-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyResourceDataArgs {

    @Field(() => ResourceDataWhereInput, {nullable:true})
    @Type(() => ResourceDataWhereInput)
    where?: ResourceDataWhereInput;
}
