import { registerEnumType } from '@nestjs/graphql';

export enum IntegrationScalarFieldEnum {
    id = "id",
    name = "name",
    userId = "userId",
    orgId = "orgId",
    provider = "provider",
    status = "status",
    cloudIdentity = "cloudIdentity",
    variant = "variant",
    credentials = "credentials",
    isConnected = "isConnected",
    isSyncHistorical = "isSyncHistorical",
    message = "message",
    lastSyncedTime = "lastSyncedTime",
    integrationMethod = "integrationMethod",
    isDeleted = "isDeleted",
    lastConnectionTriggeredAt = "lastConnectionTriggeredAt",
    updatedBy = "updatedBy",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(IntegrationScalarFieldEnum, { name: 'IntegrationScalarFieldEnum', description: undefined })
