import { registerEnumType } from '@nestjs/graphql';

export enum ProductMappingScalarFieldEnum {
    id = "id",
    resourceDataId = "resourceDataId",
    orgId = "orgId",
    productId = "productId",
    productName = "productName",
    assetType = "assetType",
    percentValue = "percentValue",
    createdBy = "createdBy",
    updatedBy = "updatedBy",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    isDeleted = "isDeleted"
}


registerEnumType(ProductMappingScalarFieldEnum, { name: 'ProductMappingScalarFieldEnum', description: undefined })
