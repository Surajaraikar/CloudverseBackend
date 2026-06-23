import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CurrencyUnit } from './currency-unit.enum';

@InputType()
export class NullableEnumCurrencyUnitFieldUpdateOperationsInput {

    @Field(() => String, {nullable:true})
    set?: string
}
