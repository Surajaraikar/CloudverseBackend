import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyByIntegrationScalarFieldEnum {
    id = "id",
    integrationId = "integrationId",
    integrationName = "integrationName",
    provider = "provider",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyByIntegrationScalarFieldEnum, { name: 'CostMonthlyByIntegrationScalarFieldEnum', description: undefined })
