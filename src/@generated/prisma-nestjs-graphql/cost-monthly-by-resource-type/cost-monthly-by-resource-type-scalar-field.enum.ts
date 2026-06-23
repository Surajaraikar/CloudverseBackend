import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyByResourceTypeScalarFieldEnum {
    id = "id",
    resourceTypeName = "resourceTypeName",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyByResourceTypeScalarFieldEnum, { name: 'CostMonthlyByResourceTypeScalarFieldEnum', description: undefined })
