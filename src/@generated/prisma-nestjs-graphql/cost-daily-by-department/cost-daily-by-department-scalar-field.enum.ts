import { registerEnumType } from '@nestjs/graphql';

export enum CostDailyByDepartmentScalarFieldEnum {
    id = "id",
    jobInfoId = "jobInfoId",
    department = "department",
    startDate = "startDate",
    endDate = "endDate",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostDailyByDepartmentScalarFieldEnum, { name: 'CostDailyByDepartmentScalarFieldEnum', description: undefined })
