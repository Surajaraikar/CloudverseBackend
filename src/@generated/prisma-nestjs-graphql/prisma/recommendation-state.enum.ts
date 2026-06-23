import { registerEnumType } from '@nestjs/graphql'

export enum RecommendationState {
  ACTIVE = 'ACTIVE',
  DISMISSED = 'DISMISSED',
  IMPLEMENTED = 'IMPLEMENTED',
  DEPRECATED = 'DEPRECATED',
  ERROR_PRONE = 'ERROR_PRONE',
  IMPLEMENTED_BY_AUTOMATION = 'IMPLEMENTED_BY_AUTOMATION',
}

registerEnumType(RecommendationState, {
  name: 'RecommendationState',
  description: undefined,
})
