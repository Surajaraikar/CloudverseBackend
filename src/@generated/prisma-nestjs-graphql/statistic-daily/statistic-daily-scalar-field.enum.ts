import { registerEnumType } from '@nestjs/graphql';

export enum StatisticDailyScalarFieldEnum {
    id = "id",
    date = "date",
    type = "type",
    provider = "provider",
    value = "value",
    unit = "unit",
    jobInfoId = "jobInfoId",
    integrationId = "integrationId",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(StatisticDailyScalarFieldEnum, { name: 'StatisticDailyScalarFieldEnum', description: undefined })
