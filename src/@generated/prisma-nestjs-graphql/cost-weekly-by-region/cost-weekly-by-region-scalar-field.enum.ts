import { registerEnumType } from '@nestjs/graphql';

export enum CostWeeklyByRegionScalarFieldEnum {
    id = "id",
    regionName = "regionName",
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


registerEnumType(CostWeeklyByRegionScalarFieldEnum, { name: 'CostWeeklyByRegionScalarFieldEnum', description: undefined })
