import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { TagType } from './tag-type.enum';

@InputType()
export class EnumTagTypeFieldUpdateOperationsInput {

    @Field(() => TagType, {nullable:true})
    set?: keyof typeof TagType;
}
