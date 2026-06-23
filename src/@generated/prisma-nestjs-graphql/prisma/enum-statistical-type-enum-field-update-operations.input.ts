import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StatisticalTypeEnum } from './statistical-type.enum';

@InputType()
export class EnumStatisticalTypeEnumFieldUpdateOperationsInput {

    @Field(() => StatisticalTypeEnum, {nullable:true})
    set?: keyof typeof StatisticalTypeEnum;
}
