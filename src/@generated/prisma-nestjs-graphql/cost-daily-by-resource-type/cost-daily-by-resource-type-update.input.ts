import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { JobInfoUpdateOneRequiredWithoutCostDailyByResourceTypeNestedInput } from '../job-info/job-info-update-one-required-without-cost-daily-by-resource-type-nested.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { FloatFieldUpdateOperationsInput } from '../prisma/float-field-update-operations.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { NullableEnumCurrencyUnitFieldUpdateOperationsInput } from '../prisma/nullable-enum-currency-unit-field-update-operations.input';

@InputType()
export class CostDailyByResourceTypeUpdateInput {

    @Field(() => JobInfoUpdateOneRequiredWithoutCostDailyByResourceTypeNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutCostDailyByResourceTypeNestedInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    resourceTypeName?: StringFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    startDate?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    endDate?: DateTimeFieldUpdateOperationsInput;

    @Field(() => FloatFieldUpdateOperationsInput, {nullable:true})
    amount?: FloatFieldUpdateOperationsInput;

    @Field(() => NullableFloatFieldUpdateOperationsInput, {nullable:true})
    amountInUsd?: NullableFloatFieldUpdateOperationsInput;

    @Field(() => NullableEnumCurrencyUnitFieldUpdateOperationsInput, {nullable:true})
    currencyUnit?: NullableEnumCurrencyUnitFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;
}
