import { registerEnumType } from '@nestjs/graphql';

export enum TagScalarFieldEnum {
    id = "id",
    orgId = "orgId",
    type = "type",
    key = "key",
    value = "value",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    isDeleted = "isDeleted"
}


registerEnumType(TagScalarFieldEnum, { name: 'TagScalarFieldEnum', description: undefined })
