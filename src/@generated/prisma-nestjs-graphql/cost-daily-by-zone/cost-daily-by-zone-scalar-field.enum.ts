import { registerEnumType } from '@nestjs/graphql';

export enum CostDailyByZoneScalarFieldEnum {
    id = "id",
    jobInfoId = "jobInfoId",
    zoneId = "zoneId",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostDailyByZoneScalarFieldEnum, { name: 'CostDailyByZoneScalarFieldEnum', description: undefined })
