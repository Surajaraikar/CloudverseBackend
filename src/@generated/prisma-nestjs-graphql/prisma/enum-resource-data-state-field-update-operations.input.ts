import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { ResourceDataState } from './resource-data-state.enum';

@InputType()
export class EnumResourceDataStateFieldUpdateOperationsInput {

    @Field(() => ResourceDataState, {nullable:true})
    set?: keyof typeof ResourceDataState;
}
