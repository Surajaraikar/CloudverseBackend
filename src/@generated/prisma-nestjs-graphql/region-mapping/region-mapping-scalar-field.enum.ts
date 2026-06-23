import { registerEnumType } from '@nestjs/graphql';

export enum RegionMappingScalarFieldEnum {
    id = "id",
    name = "name",
    regionId = "regionId",
    city = "city",
    country = "country",
    provider = "provider",
    variant = "variant",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    isDeleted = "isDeleted"
}


registerEnumType(RegionMappingScalarFieldEnum, { name: 'RegionMappingScalarFieldEnum', description: undefined })
