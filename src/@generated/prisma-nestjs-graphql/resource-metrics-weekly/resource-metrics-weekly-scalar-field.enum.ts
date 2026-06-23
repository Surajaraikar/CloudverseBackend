import { registerEnumType } from '@nestjs/graphql';

export enum ResourceMetricsWeeklyScalarFieldEnum {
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


registerEnumType(ResourceMetricsWeeklyScalarFieldEnum, { name: 'ResourceMetricsWeeklyScalarFieldEnum', description: undefined })
