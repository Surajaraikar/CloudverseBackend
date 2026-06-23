import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { RecommendationPriority } from '@generated/prisma-nestjs-graphql/prisma/recommendation-priority.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'

export interface RecommendationInterface {
  title?: string
  description?: string
  provider: CloudProvider
  recommendationCloudId: string
  priority: RecommendationPriority
  currentCost?: number
  potentialSaving?: number
  state: RecommendationState
  cloudState: CloudRecommendationState
  currencyUnit?: string
  location?: string
  regionId?: string
  action?: string
  variant?: any
  category?: string
  durationInSecond?: number

  /**
   * The type of entity that this recommendation is related to
   * Example: asset, account, etc.
   * Default is ASSET
   */
  type: RecommendationType

  /**
   * The sub-type of the recommendation for more granular categorization
   * Example: AHB_RECOMMENDATION, IDLE_VM, etc.
   */
  subType?: string

  /**
   * The last time this recommendation was updated
   */
  lastRefreshTime?: Date | string

  /* This is the link to the resource in the cloud provider console. */
  resourceConsoleUrl?: string

  /* This is Display name for the link to the resource in the cloud provider console. */
  displayResourceConsoleUrl?: string

  isCustom?: boolean
}

export interface RecommendationCreateInterface extends RecommendationInterface {
  jobInfoId: number
  resourceDataId?: number
}