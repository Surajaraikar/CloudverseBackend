import { registerEnumType } from '@nestjs/graphql';

export enum IntegrationMethod {
    USER_IDENTITY = "USER_IDENTITY",
    ADMIN_IDENTITY = "ADMIN_IDENTITY"
}


registerEnumType(IntegrationMethod, { name: 'IntegrationMethod', description: undefined })
