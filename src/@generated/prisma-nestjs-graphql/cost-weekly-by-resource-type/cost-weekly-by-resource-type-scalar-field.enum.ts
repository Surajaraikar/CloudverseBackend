import { registerEnumType } from '@nestjs/graphql';

export enum CostWeeklyByResourceTypeScalarFieldEnum {
    id = "id",
    resourceTypeName = "resourceTypeName",
    jobInfoId = "jobInfoId",
    weekOfYear = "weekOfYear",
    year = "year",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostWeeklyByResourceTypeScalarFieldEnum, { name: 'CostWeeklyByResourceTypeScalarFieldEnum', description: undefined })
