import { registerEnumType } from '@nestjs/graphql';

export enum JobInfoScalarFieldEnum {
    id = "id",
    name = "name",
    resourceTypeId = "resourceTypeId",
    integrationId = "integrationId",
    status = "status",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(JobInfoScalarFieldEnum, { name: 'JobInfoScalarFieldEnum', description: undefined })
