import { registerEnumType } from '@nestjs/graphql';

export enum RecommenderInsightScalarFieldEnum {
    id = "id",
    name = "name",
    description = "description",
    category = "category",
    state = "state",
    insightSubtype = "insightSubtype",
    severity = "severity",
    location = "location",
    variant = "variant",
    recommenderInsightCloudId = "recommenderInsightCloudId",
    resourceDataId = "resourceDataId",
    isDeleted = "isDeleted",
    createdAt = "createdAt",
    updatedAt = "updatedAt",
    jobInfoId = "jobInfoId"
}


registerEnumType(RecommenderInsightScalarFieldEnum, { name: 'RecommenderInsightScalarFieldEnum', description: undefined })
