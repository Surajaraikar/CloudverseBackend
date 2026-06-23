import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { ResourceTypeCreateInput } from './resource-type-create.input';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class CreateOneResourceTypeArgs {

    @Field(() => ResourceTypeCreateInput, {nullable:false})
    @Type(() => ResourceTypeCreateInput)
    @ValidateNested()
    data!: ResourceTypeCreateInput;
}
