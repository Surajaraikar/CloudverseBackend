import { registerEnumType } from '@nestjs/graphql';

export enum CostDailyByRegionScalarFieldEnum {
    id = "id",
    regionName = "regionName",
    jobInfoId = "jobInfoId",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostDailyByRegionScalarFieldEnum, { name: 'CostDailyByRegionScalarFieldEnum', description: undefined })
