import { registerEnumType } from '@nestjs/graphql';

export enum CostMonthlyByDepartmentScalarFieldEnum {
    id = "id",
    department = "department",
    jobInfoId = "jobInfoId",
    date = "date",
    amount = "amount",
    amountInUsd = "amountInUsd",
    currencyUnit = "currencyUnit",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(CostMonthlyByDepartmentScalarFieldEnum, { name: 'CostMonthlyByDepartmentScalarFieldEnum', description: undefined })
