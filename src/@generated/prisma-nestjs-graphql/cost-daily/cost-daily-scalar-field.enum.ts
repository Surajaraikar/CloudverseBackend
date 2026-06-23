import { registerEnumType } from '@nestjs/graphql';

export enum CostDailyScalarFieldEnum {
    id = "id",
    cloudId = "cloudId",
    jobInfoId = "jobInfoId",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostDailyScalarFieldEnum, { name: 'CostDailyScalarFieldEnum', description: undefined })
