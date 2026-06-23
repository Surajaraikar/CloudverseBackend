import { registerEnumType } from '@nestjs/graphql';

export enum ResourceMetricsMonthlyScalarFieldEnum {
    id = "id",
    label = "label",
    type = "type",
    cloudId = "cloudId",
    datetime = "datetime",
    avgValue = "avgValue",
    minValue = "minValue",
    maxValue = "maxValue",
    totalValue = "totalValue",
    unit = "unit",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    regionId = "regionId",
    jobInfoId = "jobInfoId"
}


registerEnumType(ResourceMetricsMonthlyScalarFieldEnum, { name: 'ResourceMetricsMonthlyScalarFieldEnum', description: undefined })
