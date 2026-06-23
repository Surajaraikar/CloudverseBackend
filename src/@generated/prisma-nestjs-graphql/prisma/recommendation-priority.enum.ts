import { registerEnumType } from '@nestjs/graphql';

export enum RecommendationPriority {
    HIGH = "HIGH",
    MEDIUM = "MEDIUM",
    LOW = "LOW"
}


registerEnumType(RecommendationPriority, { name: 'RecommendationPriority', description: undefined })
