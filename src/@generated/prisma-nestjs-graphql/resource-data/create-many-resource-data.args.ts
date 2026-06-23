import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceDataCreateManyInput } from './resource-data-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyResourceDataArgs {

    @Field(() => [ResourceDataCreateManyInput], {nullable:false})
    @Type(() => ResourceDataCreateManyInput)
    data!: Array<ResourceDataCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
