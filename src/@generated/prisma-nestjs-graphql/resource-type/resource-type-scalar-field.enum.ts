import { registerEnumType } from '@nestjs/graphql';

export enum ResourceTypeScalarFieldEnum {
    id = "id",
    name = "name",
    label = "label",
    categoryId = "categoryId",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(ResourceTypeScalarFieldEnum, { name: 'ResourceTypeScalarFieldEnum', description: undefined })
