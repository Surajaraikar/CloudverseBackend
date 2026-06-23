import { registerEnumType } from '@nestjs/graphql';

export enum CostWeeklyByZoneScalarFieldEnum {
    id = "id",
    zoneId = "zoneId",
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


registerEnumType(CostWeeklyByZoneScalarFieldEnum, { name: 'CostWeeklyByZoneScalarFieldEnum', description: undefined })
