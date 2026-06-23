import { registerEnumType } from '@nestjs/graphql';

export enum ResourceCategoryScalarFieldEnum {
    id = "id",
    name = "name",
    label = "label",
    type = "type",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(ResourceCategoryScalarFieldEnum, { name: 'ResourceCategoryScalarFieldEnum', description: undefined })
