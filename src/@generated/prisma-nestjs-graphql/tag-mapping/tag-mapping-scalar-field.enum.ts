import { registerEnumType } from '@nestjs/graphql';

export enum TagMappingScalarFieldEnum {
    id = "id",
    resourceDataId = "resourceDataId",
    tagId = "tagId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(TagMappingScalarFieldEnum, { name: 'TagMappingScalarFieldEnum', description: undefined })
