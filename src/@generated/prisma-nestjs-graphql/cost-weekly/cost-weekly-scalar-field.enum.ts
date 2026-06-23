import { registerEnumType } from '@nestjs/graphql';

export enum CostWeeklyScalarFieldEnum {
    id = "id",
    cloudId = "cloudId",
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


registerEnumType(CostWeeklyScalarFieldEnum, { name: 'CostWeeklyScalarFieldEnum', description: undefined })
