import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyByZoneScalarFieldEnum {
    id = "id",
    zoneId = "zoneId",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyByZoneScalarFieldEnum, { name: 'CostMonthlyByZoneScalarFieldEnum', description: undefined })
