import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataWhereUniqueInput } from '../resource-data/resource-data-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueResourceDataOrThrowArgs {

    @Field(() => ResourceDataWhereUniqueInput, {nullable:false})
    @Type(() => ResourceDataWhereUniqueInput)
    where!: ResourceDataWhereUniqueInput;
}
