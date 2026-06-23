import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeCreateManyInput } from './resource-type-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceTypeArgs {

    @Field(() => [ResourceTypeCreateManyInput], {nullable:false})
    @Type(() => ResourceTypeCreateManyInput)
    data!: Array<ResourceTypeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
