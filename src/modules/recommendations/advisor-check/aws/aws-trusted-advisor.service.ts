import { CloudRecommendationState } from '@generated/prisma-nestjs-graphql/prisma/cloud-recommendation-state.enum'
import { Injectable, Logger } from '@nestjs/common'
import {
  DescribeTrustedAdvisorCheckRefreshStatusesCommand,
  DescribeTrustedAdvisorCheckResultCommand,
  DescribeTrustedAdvisorCheckResultCommandOutput,
  DescribeTrustedAdvisorChecksCommand,
  DescribeTrustedAdvisorChecksCommandOutput,
  DescribeTrustedAdvisorCheckSummariesCommand,
  DescribeTrustedAdvisorCheckSummariesCommandOutput,
  SupportClient,
  TrustedAdvisorCheckDescription,
  TrustedAdvisorCheckResult,
  TrustedAdvisorCheckSummary,
} from '@aws-sdk/client-support'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { Integration, RecommendationPriority } from '@prisma/client'
import { RecommenderInterface } from '@common/interfaces/recommender.interface'
import { RecommendationCreateInterface } from '@common/interfaces/recommendation.interface'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { RecommendationState } from '@generated/prisma-nestjs-graphql/prisma/recommendation-state.enum'
import { RecommendationType } from '@generated/prisma-nestjs-graphql/prisma/recommendation-type.enum'
import { CurrencyUnit } from '../../../../@generated/prisma-nestjs-graphql/prisma/currency-unit.enum'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'

interface ITrustedAdvisorCheck extends TrustedAdvisorCheckDescription {
  trustedAdvisorCheckResult?: TrustedAdvisorCheckResult
  trustedAdvisorCheckSummary?: TrustedAdvisorCheckSummary
}

@Injectable()
export default class AwsTrustedAdvisorService implements RecommenderInterface {
  private logger = new Logger(AwsTrustedAdvisorService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<RecommendationCreateInterface[]> {
    // Retrieve all checks
    const result = await this.describeTrustedAdvisorChecks(integration)

    if (!result) {
      this.logger.warn(`Recommendation not response`)
      return []
    }
    const { checks } = result

    let recommendationsCreateInput: RecommendationCreateInterface[] = []
    // Retrieve all check results
    for (const check of checks) {
      const { result } = await this.describeTrustedAdvisorCheckResult(
        integration,
        check.id,
      )

      // Transform the data
      const priority = this.mapPriority(result.status)
      const category = check.category.toUpperCase()
      const potentialSaving =
        result.categorySpecificSummary?.costOptimizing?.estimatedMonthlySavings
      const variant: ITrustedAdvisorCheck = {
        ...check,
        trustedAdvisorCheckResult: result,
      }

      // Create recommendations input for saving to database
      const recommendationCreateInput: RecommendationCreateInterface = {
        title: check.name,
        description: check.description,
        jobInfoId,
        provider: CloudProvider.AWS,
        recommendationCloudId: check.id,
        category,
        priority,
        potentialSaving, // Default per month
        currencyUnit: potentialSaving ? CurrencyUnit.USD : null, // Default USD
        state: RecommendationState.ACTIVE,
        cloudState: CloudRecommendationState.UNKNOWN,
        type: RecommendationType.ACCOUNT,
        variant,
      }

      recommendationsCreateInput.push(recommendationCreateInput)
    }

    // Retrieve all check summaries
    const checkIds = checks.map((check) => check.id)
    const { summaries } = await this.describeTrustedAdvisorCheckSummaries(
      integration,
      checkIds,
    )
    // Map the summaries to the recommendations
    recommendationsCreateInput = this.mapTheSummariesToRecommendations(
      recommendationsCreateInput,
      summaries,
    )

    return recommendationsCreateInput
  }

  private mapPriority(statusFromAWS: string) {
    // The alert status of the check: "ok" (green), "warning" (yellow), "error" (red), or "not_available"
    const theMappingDictionary = {
      ok: RecommendationPriority.LOW,
      warning: RecommendationPriority.MEDIUM,
      error: RecommendationPriority.HIGH,
    }
    try {
      return theMappingDictionary[statusFromAWS]
    } catch (e) {
      this.logger.error(JSON.stringify(e))
      return RecommendationPriority.LOW
    }
  }

  // ! FIXME: change any to Integration
  async describeTrustedAdvisorChecks(
    integration: any,
  ): Promise<DescribeTrustedAdvisorChecksCommandOutput> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new SupportClient({
      credentials: decryptedCredentials,
      region: AwsRegionsEnum.VIRGINIA,
    })
    const command = new DescribeTrustedAdvisorChecksCommand({
      language: 'en', // Default language
    })
    try {
      return await client.send(command)
    } catch (e) {
      this.logger.error(JSON.stringify(e))
      return null
    }
  }

  async describeTrustedAdvisorCheckResult(
    integration: any,
    checkId: string,
  ): Promise<DescribeTrustedAdvisorCheckResultCommandOutput> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new SupportClient({
      credentials: decryptedCredentials,
      region: AwsRegionsEnum.VIRGINIA,
    })
    const command = new DescribeTrustedAdvisorCheckResultCommand({
      checkId,
      language: 'en', //Default language
    })
    try {
      return await client.send(command)
    } catch (e) {
      this.logger.error(JSON.stringify(e))
      return null
    }
  }

  async describeTrustedAdvisorCheckSummaries(
    integration: any,
    checkIds: Array<string>,
  ): Promise<DescribeTrustedAdvisorCheckSummariesCommandOutput> {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new SupportClient({
      credentials: decryptedCredentials,
      region: AwsRegionsEnum.VIRGINIA,
    })
    const command = new DescribeTrustedAdvisorCheckSummariesCommand({
      checkIds,
    })
    try {
      return await client.send(command)
    } catch (e) {
      this.logger.error(JSON.stringify(e))
      return null
    }
  }

  async describeTrustedAdvisorCheckRefreshStatuses(
    integration: any,
    checkIds: Array<string>,
  ) {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const client = new SupportClient({
      credentials: decryptedCredentials,
      region: AwsRegionsEnum.VIRGINIA,
    })
    const command = new DescribeTrustedAdvisorCheckRefreshStatusesCommand({
      checkIds,
    })
    try {
      return await client.send(command)
    } catch (e) {
      this.logger.error(JSON.stringify(e))
      return null
    }
  }

  private mapTheSummariesToRecommendations(
    recommendationsCreateInput: RecommendationCreateInterface[],
    summaries: TrustedAdvisorCheckSummary[],
  ): RecommendationCreateInterface[] {
    for (const summary of summaries) {
      const recommendation = recommendationsCreateInput.find(
        (recommendation) =>
          recommendation.recommendationCloudId === summary.checkId,
      )
      if (recommendation) {
        try {
          recommendation.lastRefreshTime = summary.timestamp
        } catch (e) {
          this.logger.debug(summary)
          this.logger.debug(recommendation)
          this.logger.error(JSON.stringify(e))
        }
        recommendation.variant.trustedAdvisorCheckSummary = summary
      }
    }
    return recommendationsCreateInput
  }
}
