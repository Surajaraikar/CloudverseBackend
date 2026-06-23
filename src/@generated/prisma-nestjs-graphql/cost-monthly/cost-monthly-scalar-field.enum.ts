import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyScalarFieldEnum {
    id = "id",
    cloudId = "cloudId",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyScalarFieldEnum, { name: 'CostMonthlyScalarFieldEnum', description: undefined })
