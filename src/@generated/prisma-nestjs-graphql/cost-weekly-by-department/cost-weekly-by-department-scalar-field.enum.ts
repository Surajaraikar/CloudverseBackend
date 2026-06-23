import { registerEnumType } from '@nestjs/graphql';

export enum CostWeeklyByDepartmentScalarFieldEnum {
    id = "id",
    department = "department",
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


registerEnumType(CostWeeklyByDepartmentScalarFieldEnum, { name: 'CostWeeklyByDepartmentScalarFieldEnum', description: undefined })
