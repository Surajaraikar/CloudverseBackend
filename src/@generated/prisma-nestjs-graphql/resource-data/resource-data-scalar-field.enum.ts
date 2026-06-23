import { registerEnumType } from '@nestjs/graphql';

export enum ResourceDataScalarFieldEnum {
    id = "id",
    cloudId = "cloudId",
    name = "name",
    jobInfoId = "jobInfoId",
    variant = "variant",
    isDeleted = "isDeleted",
    resourceState = "resourceState",
    resourceCreatedTime = "resourceCreatedTime",
    regionId = "regionId",
    zoneId = "zoneId",
    createdBy = "createdBy",
    updatedBy = "updatedBy",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    accruedCost = "accruedCost"
}


registerEnumType(ResourceDataScalarFieldEnum, { name: 'ResourceDataScalarFieldEnum', description: undefined })
