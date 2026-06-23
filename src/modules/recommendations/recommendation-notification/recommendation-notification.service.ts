import { Injectable, Logger } from '@nestjs/common'
import { PrismaService } from '@modules/prisma/prisma.service'
import { QueueService } from '@modules/queue/queue.service'
import { IEventPublish } from '@common/interfaces/event.interface'
import { RecommendationsService } from '../recommendations.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@Injectable()
export class RecommendationNotificationService {
  private readonly logger = new Logger(RecommendationNotificationService.name)

  constructor(
    private readonly prisma: PrismaService,
    private readonly queueService: QueueService,
    private readonly recommendationsService: RecommendationsService,
  ) {}

  /**
   * Send recommendation notification for a specific organization
   */
  async sendRecommendationNotification(
    orgId: number,
    provider?: CloudProvider,
  ): Promise<void> {
    try {
      // Get organization slugId
      const slugId = await this.getOrganizationSlugId(orgId)
      if (!slugId) {
        return
      }

      // Get Tenant Admin emails
      const tenantAdmins = await this.getTenantAdminEmails(orgId)
      if (tenantAdmins.length === 0) {
        return
      }

      // Get recommendation summary (top 3 services)
      const summary =
        await this.recommendationsService.getRecommendationSummaryForNotification(
          orgId,
          provider,
          3, // top 3 services
        )

      // Skip if no recommendations
      if (summary.recommendationCount === 0) {
        return
      }

      // Format currency
      const formatCurrency = (amount: number, unit: string): string => {
        // Map currency unit to ISO code
        const currencyMap: Record<string, string> = {
          USD: 'USD',
          EUR: 'EUR',
          GBP: 'GBP',
          INR: 'INR',
          // Add more as needed
        }
        const currencyCode = currencyMap[unit] || 'USD'

        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: currencyCode,
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(amount)
      }

      // Build notification payload
      const messagePayload = {
        pattern: 'notification.sendMail',
        data: {
          subject: 'Weekly Optimization Report',
          template: 'RECOMMENDATION_EXPLAINED',
          recipients: tenantAdmins.map((admin) => admin.email),
          payload: {
            recommendationCount: summary.recommendationCount,
            totalSavings: formatCurrency(
              summary.totalSavings,
              summary.currencyUnit,
            ),
            services: summary.services.map((service) => ({
              name: service.name,
              recommendationCount: service.recommendationCount,
              savings: formatCurrency(service.savings, summary.currencyUnit),
            })),
            viewAllUrl: `https://${slugId}.cloudverse.ai/optimization/recommendations`,
          },
        },
      }

      // Send to RabbitMQ
      const exchange =
        process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE ||
        process.env.RABBITMQ_ALARM_EXCHANGE ||
        'alarm-trigger-exchange-test'

      const eventData: IEventPublish = {
        exchange,
        routingKey: '', // Empty routing key (matches the binding in RabbitMQ)
        message: messagePayload,
      }

      await this.queueService.publishEvent(eventData)
    } catch (error) {
      this.logger.error(
        `Failed to send recommendation notification for orgId ${orgId}:`,
        error,
      )
      // Don't throw - we don't want to break the process if notification fails
    }
  }

  /**
   * Send recommendation notifications for all organizations
   */
  async sendRecommendationNotificationsForAllOrgs(
    provider?: CloudProvider,
  ): Promise<void> {
    try {
      const orgs = await this.getAllOrganizations()
      for (const org of orgs) {
        await this.sendRecommendationNotification(org.id, provider)
      }
    } catch (error) {
      this.logger.error(
        'Failed to send recommendation notifications for all orgs:',
        error,
      )
    }
  }

  /**
   * Get all organizations that have integrations
   */
  private async getAllOrganizations(): Promise<Array<{ id: number }>> {
    try {
      const query = `
        SELECT DISTINCT "orgId" as id
        FROM cloud_provider_driver.integration
        WHERE "isDeleted" = false
      `
      return await this.prisma.$queryRawUnsafe<Array<{ id: number }>>(query)
    } catch (error) {
      this.logger.error('Failed to get all organizations:', error)
      return []
    }
  }

  /**
   * Get organization slugId for URL construction
   */
  private async getOrganizationSlugId(orgId: number): Promise<string | null> {
    try {
      // First check if organization exists at all
      const orgCheckQuery = `
        SELECT id, "slugId", "isDeleted"
        FROM platform_iam."Organization"
        WHERE id = ${orgId}
        LIMIT 1
      `
      const orgCheck = await this.prisma.$queryRawUnsafe<
        Array<{ id: number; slugId: string | null; isDeleted: boolean }>
      >(orgCheckQuery)

      if (orgCheck.length === 0) {
        return null
      }

      const org = orgCheck[0]

      if (org.isDeleted) {
        return null
      }

      if (!org.slugId || org.slugId.trim() === '') {
        return null
      }

      return org.slugId
    } catch (error) {
      this.logger.error(`Failed to get slugId for orgId ${orgId}:`, error)
      return null
    }
  }

  /**
   * Get tenant admin emails for an organization
   */
  private async getTenantAdminEmails(orgId: number): Promise<
    Array<{
      id: number
      email: string
      firstName: string | null
      lastName: string | null
    }>
  > {
    try {
      const query = `
        SELECT 
          u.id,
          u.email,
          u."firstName",
          u."lastName"
        FROM platform_iam."User" u
        JOIN platform_iam."_RealmRoleToUser" rru ON u.id = rru."B"
        JOIN platform_iam."RealmRole" rr ON rru."A" = rr.id
        WHERE u."organizationId" = ${orgId}
          AND rr.name = 'Tenant Admin'
          AND u."isDeleted" = false
          AND u.email IS NOT NULL
          AND u.email != ''
      `

      const admins = await this.prisma.$queryRawUnsafe<
        Array<{
          id: number
          email: string
          firstName: string | null
          lastName: string | null
        }>
      >(query)

      return admins || []
    } catch (error) {
      this.logger.error(
        `Failed to get tenant admin emails for orgId ${orgId}:`,
        error,
      )
      return []
    }
  }
}

