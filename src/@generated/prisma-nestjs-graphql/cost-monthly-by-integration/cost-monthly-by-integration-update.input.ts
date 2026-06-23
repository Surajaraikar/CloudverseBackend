import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { JobInfoUpdateOneRequiredWithoutCostMonthlyByIntegrationNestedInput } from '../job-info/job-info-update-one-required-without-cost-monthly-by-integration-nested.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { FloatFieldUpdateOperationsInput } from '../prisma/float-field-update-operations.input';
import { NullableFloatFieldUpdateOperationsInput } from '../prisma/nullable-float-field-update-operations.input';
import { NullableEnumCurrencyUnitFieldUpdateOperationsInput } from '../prisma/nullable-enum-currency-unit-field-update-operations.input';

@InputType()
export class CostMonthlyByIntegrationUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    integrationId?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    integrationName?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    provider?: StringFieldUpdateOperationsInput;

    @Field(() => JobInfoUpdateOneRequiredWithoutCostMonthlyByIntegrationNestedInput, {nullable:true})
    jobInfo?: JobInfoUpdateOneRequiredWithoutCostMonthlyByIntegrationNestedInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    date?: DateTimeFieldUpdateOperationsInput;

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
