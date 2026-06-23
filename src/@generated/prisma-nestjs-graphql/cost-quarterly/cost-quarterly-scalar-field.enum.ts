import { registerEnumType } from '@nestjs/graphql';

export enum CostQuarterlyScalarFieldEnum {
    id = "id",
    cloudId = "cloudId",
    jobInfoId = "jobInfoId",
    quarterOfYear = "quarterOfYear",
    year = "year",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostQuarterlyScalarFieldEnum, { name: 'CostQuarterlyScalarFieldEnum', description: undefined })
