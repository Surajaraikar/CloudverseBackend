import { registerEnumType } from '@nestjs/graphql';

export enum RecommendationScalarFieldEnum {
    id = "id",
    title = "title",
    description = "description",
    provider = "provider",
    resourceDataId = "resourceDataId",
    regionId = "regionId",
    recommendationCloudId = "recommendationCloudId",
    priority = "priority",
    potentialSaving = "potentialSaving",
    currencyUnit = "currencyUnit",
    cloudState = "cloudState",
    state = "state",
    location = "location",
    action = "action",
    category = "category",
    reason = "reason",
    durationInSecond = "durationInSecond",
    lastRefreshTime = "lastRefreshTime",
    displayResourceConsoleUrl = "displayResourceConsoleUrl",
    resourceConsoleUrl = "resourceConsoleUrl",
    type = "type",
    variant = "variant",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    jobInfoId = "jobInfoId"
}


registerEnumType(RecommendationScalarFieldEnum, { name: 'RecommendationScalarFieldEnum', description: undefined })
