import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFieldUpdateOperationsInput } from '../prisma/int-field-update-operations.input';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { EnumCloudProviderFieldUpdateOperationsInput } from '../prisma/enum-cloud-provider-field-update-operations.input';
import { EnumIntegrationStatusFieldUpdateOperationsInput } from '../prisma/enum-integration-status-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { GraphQLJSON } from 'graphql-type-json';
import * as Validator from 'class-validator';
import { BoolFieldUpdateOperationsInput } from '../prisma/bool-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { EnumIntegrationMethodFieldUpdateOperationsInput } from '../prisma/enum-integration-method-field-update-operations.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { JobInfoUncheckedUpdateManyWithoutIntegrationNestedInput } from '../job-info/job-info-unchecked-update-many-without-integration-nested.input';
import { StatisticDailyUncheckedUpdateManyWithoutIntegrationNestedInput } from '../statistic-daily/statistic-daily-unchecked-update-many-without-integration-nested.input';

@InputType()
export class IntegrationUncheckedUpdateInput {

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    id?: IntFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    name?: StringFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    userId?: IntFieldUpdateOperationsInput;

    @Field(() => IntFieldUpdateOperationsInput, {nullable:true})
    orgId?: IntFieldUpdateOperationsInput;

    @Field(() => EnumCloudProviderFieldUpdateOperationsInput, {nullable:true})
    provider?: EnumCloudProviderFieldUpdateOperationsInput;

    @Field(() => EnumIntegrationStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumIntegrationStatusFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    cloudIdentity?: NullableStringFieldUpdateOperationsInput;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    variant?: any;

    @Field(() => GraphQLJSON, {nullable:true})
    @Validator.IsOptional()
    credentials?: any;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isConnected?: BoolFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isSyncHistorical?: BoolFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    message?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    lastSyncedTime?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => EnumIntegrationMethodFieldUpdateOperationsInput, {nullable:true})
    integrationMethod?: EnumIntegrationMethodFieldUpdateOperationsInput;

    @Field(() => BoolFieldUpdateOperationsInput, {nullable:true})
    isDeleted?: BoolFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    lastConnectionTriggeredAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    updatedBy?: NullableIntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => JobInfoUncheckedUpdateManyWithoutIntegrationNestedInput, {nullable:true})
    jobInfo?: JobInfoUncheckedUpdateManyWithoutIntegrationNestedInput;

    @Field(() => StatisticDailyUncheckedUpdateManyWithoutIntegrationNestedInput, {nullable:true})
    StatisticDaily?: StatisticDailyUncheckedUpdateManyWithoutIntegrationNestedInput;
}
