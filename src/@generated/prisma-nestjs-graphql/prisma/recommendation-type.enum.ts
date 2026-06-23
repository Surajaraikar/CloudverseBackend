import { registerEnumType } from '@nestjs/graphql';

export enum RecommendationType {
    ASSET = "ASSET",
    ACCOUNT = "ACCOUNT",
    LICENSING = "LICENSING",
    APP_SERVICE = "APP_SERVICE",
}


registerEnumType(RecommendationType, { name: 'RecommendationType', description: undefined })
