import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyByRegionScalarFieldEnum {
    id = "id",
    regionName = "regionName",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyByRegionScalarFieldEnum, { name: 'CostMonthlyByRegionScalarFieldEnum', description: undefined })
