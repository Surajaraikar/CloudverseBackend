import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { EnumStatisticalTypeEnumFieldUpdateOperationsInput } from '../prisma/enum-statistical-type-enum-field-update-operations.input';
import { EnumCloudProviderFieldUpdateOperationsInput } from '../prisma/enum-cloud-provider-field-update-operations.input';
import { FloatFieldUpdateOperationsInput } from '../prisma/float-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { IntegrationUpdateOneWithoutStatisticDailyNestedInput } from '../integration/integration-update-one-without-statistic-daily-nested.input';

@InputType()
export class StatisticDailyUpdateInput {

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    date?: DateTimeFieldUpdateOperationsInput;

    @Field(() => EnumStatisticalTypeEnumFieldUpdateOperationsInput, {nullable:true})
    type?: EnumStatisticalTypeEnumFieldUpdateOperationsInput;

    @Field(() => EnumCloudProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumCloudProviderFieldUpdateOperationsInput;

    @Field(() => FloatFieldUpdateOperationsInput, {nullable:true})
    value?: FloatFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    unit?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    jobInfoId?: NullableIntFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => IntegrationUpdateOneWithoutStatisticDailyNestedInput, {nullable:true})
    integration?: IntegrationUpdateOneWithoutStatisticDailyNestedInput;
}
