import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceCategoryType } from './resource-category-type.enum';

@InputType()
export class EnumResourceCategoryTypeFieldUpdateOperationsInput {

    @Field(() => ResourceCategoryType, {nullable:true})
    set?: keyof typeof ResourceCategoryType;
}
