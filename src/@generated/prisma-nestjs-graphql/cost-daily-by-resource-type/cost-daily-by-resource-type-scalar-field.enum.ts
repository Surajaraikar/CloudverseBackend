import { registerEnumType } from '@nestjs/graphql';

export enum CostDailyByResourceTypeScalarFieldEnum {
    id = "id",
    jobInfoId = "jobInfoId",
    resourceTypeName = "resourceTypeName",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostDailyByResourceTypeScalarFieldEnum, { name: 'CostDailyByResourceTypeScalarFieldEnum', description: undefined })
