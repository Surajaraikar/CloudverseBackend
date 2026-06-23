import { registerEnumType } from '@nestjs/graphql';

export enum ResourceMetrics5mScalarFieldEnum {
    id = "id",
    label = "label",
    type = "type",
    cloudId = "cloudId",
    datetime = "datetime",
    avgValue = "avgValue",
    minValue = "minValue",
    maxValue = "maxValue",
    unit = "unit",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    regionId = "regionId",
    jobInfoId = "jobInfoId"
}


registerEnumType(ResourceMetrics5mScalarFieldEnum, { name: 'ResourceMetrics5mScalarFieldEnum', description: undefined })
