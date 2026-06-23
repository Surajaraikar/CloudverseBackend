import { registerEnumType } from '@nestjs/graphql';

export enum CloudRecommendationState {
    ACTIVE = "ACTIVE",
    SUCCEEDED = "SUCCEEDED",
    FAILED = "FAILED",
    ACKNOWLEDGED = "ACKNOWLEDGED",
    DISMISSED = "DISMISSED",
    UNKNOWN = "UNKNOWN",
    CLAIMED = "CLAIMED"
}


registerEnumType(CloudRecommendationState, { name: 'CloudRecommendationState', description: undefined })
