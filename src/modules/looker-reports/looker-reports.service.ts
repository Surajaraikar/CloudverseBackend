import { ModelNameEnum } from '@common/enums/model-name.enum'
import { OrderDirection } from '@common/graphql/order/order-direction'
import { CurrentUserInterface } from '@common/interfaces/current-user.interface'
import { IEventPublish } from '@common/interfaces/event.interface'
import {
  IDashboard,
  IEmbedSsoParams,
  IScheduledPlan,
  Looker40SDK,
} from '@looker/sdk'
import { LookerNodeSDK } from '@looker/sdk-node'
import { HelperService } from '@modules/helper/helper.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { QueueService } from '@modules/queue/queue.service'
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { HttpUtils, ObjectUtils } from '@utils'
import moment from 'moment'
import {
  LOOKER_ERROR_MESSAGE,
  LOOKER_PERMISSIONS,
  DATA_TRANSFER_DASHBOARD_IDS,
} from './constants/looker-reports.constant'
import { CreateLookerDashboardScheduleInput } from './dto/create-looker-dashboard-schedule.input'
import { GetLookerDashboardInput } from './dto/get-looker-dashboard.input'
import {
  DashboardRequest,
  GetMultipleLookerDashboardsInput,
} from './dto/get-multiple-looker-dashboards.input'
import {
  FilterLookerDashboardInput,
  LookerDashboardOrderByInput,
  QueryLookerDashboardInput,
} from './dto/query-looker-dashboard.input'
import { CreateLookerDashboardScheduleEntity } from './entities/create-looker-dashboard-schedule.entity'
import { DataTransferDashboardEntity } from './entities/data-transfer-dashboard.entity'
import { DeleteLookerDashboardEntity } from './entities/delete-looker-dashboard.entity'
import { LookerDashboardEntity } from './entities/looker-dashboard.entity'
import { MultipleLookerDashboardsEntity } from './entities/multiple-looker-dashboards.entity'
import { PaginatedLookerDashboards } from './entities/paginated-looker-dashboards.entity'
import {
  FilterLookerDashboardField,
  LookerScheduleFormat,
  PerspectiveSpendTrendType,
} from './enums/looker-reports.enums'
import { convertFrequencyToCrontab } from './utils/looker-reports.utils'

@Injectable()
export class LookerReportsService implements OnModuleInit {
  private logger = new Logger(LookerReportsService.name)
  private sdk: Looker40SDK

  constructor(
    private readonly queueService: QueueService,
    private readonly prisma: PrismaService,
    private readonly helperService: HelperService,
  ) {}

  async onModuleInit() {
    try {
      this.sdk = LookerNodeSDK.init40()
    } catch (error) {
      this.logger.error(
        `Failed to initialize Looker SDK: ${JSON.stringify(error)}`,
      )
    }
  }

  async getAllLookerDashboards(
    orgId: number,
    query: QueryLookerDashboardInput,
  ): Promise<PaginatedLookerDashboards> {
    const { skip = 0, take = 10, filter, orderBy } = query

    try {
      const lookerReport = await this.prisma.lookerReport.findFirst({
        where: { orgId },
      })

      if (!lookerReport) {
        throw new NotFoundException(
          LOOKER_ERROR_MESSAGE.LOOKER_REPORT_NOT_FOUND,
        )
      }

      const where: Prisma.LookerDashboardWhereInput = {
        AND: [
          {
            isDeleted: false,
            folderId: lookerReport.folderId,
          },
          ...this.buildLookerDashboardFilterQuery(filter),
        ],
      }

      const lookerDashboardOrderBy =
        this.buildLookerDashboardOrderByQuery(orderBy)

      const nodes = await this.prisma.lookerDashboard.findMany({
        skip,
        take,
        where,
        orderBy: lookerDashboardOrderBy,
      })

      return await this.helperService.paginated<PaginatedLookerDashboards>(
        ModelNameEnum.lookerDashboard,
        where,
        nodes,
        skip,
        take,
      )
    } catch (error) {
      this.logger.error(
        `Failed to get Looker dashboards: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_GET_LOOKER_DASHBOARDS,
      )
    }
  }

  async getLookerDashboard(
    user: CurrentUserInterface,
    input: GetLookerDashboardInput,
  ): Promise<LookerDashboardEntity> {
    const { orgId, orgName } = user
    const { attributes = {} } = input
    let { id } = input
    // FIXME: Temporary fix for a specific dashboard
    id = id === '284' && orgId === 308 ? '345' : id
    try {
      const dashboard = await this.fetchAndValidateDashboard(id)

      const model = attributes['model'] || dashboard.model
      const body = await this.createEmbedSsoParams(
        dashboard,
        orgId,
        orgName,
        user.id,
        model,
        attributes,
      )

      const { url } = await this.sdk.ok(this.sdk.create_sso_embed_url(body))

      return this.buildDashboardResponse(dashboard, url)
    } catch (error) {
      this.logger.error(
        `Failed to get detail Looker dashboard: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_GET_DETAIL_LOOKER_DASHBOARD,
      )
    }
  }

  async getMultipleLookerDashboards(
    user: CurrentUserInterface,
    input: GetMultipleLookerDashboardsInput,
  ): Promise<MultipleLookerDashboardsEntity> {
    const { orgId, orgName } = user
    const { dashboards: dashboardRequests } = input

    try {
      const dashboardPromises = dashboardRequests.map(
        async (request: DashboardRequest) => {
          const { id, attributes = {} } = request

          try {
            const dashboard = await this.fetchAndValidateDashboard(id)

            const model = attributes['model'] || dashboard.model
            const body = await this.createEmbedSsoParams(
              dashboard,
              orgId,
              orgName,
              user.id,
              model,
              attributes,
            )

            const { url } = await this.sdk.ok(
              this.sdk.create_sso_embed_url(body),
            )

            return this.buildDashboardResponse(dashboard, url)
          } catch (error) {
            this.logger.error(
              `Failed to get Looker dashboard ${id}: ${JSON.stringify(error)}`,
            )
            return null
          }
        },
      )

      const results = await Promise.all(dashboardPromises)

      const dashboards = results.filter(
        (dashboard) => dashboard !== null,
      ) as LookerDashboardEntity[]

      return { dashboards }
    } catch (error) {
      this.logger.error(
        `Failed to get multiple Looker dashboards: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_GET_LOOKER_DASHBOARDS,
      )
    }
  }

  private async fetchAndValidateDashboard(id: string): Promise<any> {
    const lookerDashboard = await this.prisma.lookerDashboard.findFirst({
      where: { dashboardId: id },
    })

    if (!lookerDashboard) {
      throw new NotFoundException(
        LOOKER_ERROR_MESSAGE.LOOKER_DASHBOARD_NOT_FOUND,
      )
    }

    const dashboard = await this.sdk.ok(this.sdk.dashboard(id))

    if (!dashboard || dashboard.deleted) {
      throw new NotFoundException(
        LOOKER_ERROR_MESSAGE.LOOKER_DASHBOARD_NOT_FOUND,
      )
    }

    await this.updateDashboardMetadata(dashboard, id)

    return { ...dashboard, model: lookerDashboard.model }
  }

  private async updateDashboardMetadata(
    dashboard: IDashboard,
    id: string,
  ): Promise<void> {
    await this.prisma.lookerDashboard.update({
      where: {
        dashboardId: id,
      },
      data: {
        title: dashboard.title,
        updatedAt: moment.utc(dashboard.updated_at).toDate(),
        lastRunAt: moment
          .utc(dashboard.last_accessed_at ?? moment().utc())
          .toDate(),
      },
    })
  }

  private buildDashboardResponse(
    dashboard: IDashboard,
    embedUrl: string,
  ): LookerDashboardEntity {
    return {
      id: dashboard.id,
      title: dashboard.title,
      createdAt: moment.utc(dashboard.created_at).toDate(),
      updatedAt: moment.utc(dashboard.updated_at).toDate(),
      lastRunAt: moment
        .utc(dashboard.last_accessed_at ?? moment().utc())
        .toDate(),
      embedUrl,
    }
  }

  async createLookerDashboardSchedule(
    orgId: number,
    input: CreateLookerDashboardScheduleInput,
  ): Promise<CreateLookerDashboardScheduleEntity> {
    const { id, frequency, expiryDate, emails, type } = input
    let scheduled = false

    try {
      const lookerDashboard = await this.prisma.lookerDashboard.findFirst({
        where: {
          dashboardId: id,
          orgId,
        },
      })

      if (!lookerDashboard) {
        throw new NotFoundException(
          LOOKER_ERROR_MESSAGE.LOOKER_DASHBOARD_NOT_FOUND,
        )
      }

      const dashboard: IDashboard = await this.sdk.ok(this.sdk.dashboard(id))

      if (!dashboard || dashboard.deleted) {
        throw new NotFoundException(
          LOOKER_ERROR_MESSAGE.LOOKER_DASHBOARD_NOT_FOUND,
        )
      }

      const req: IScheduledPlan = {
        dashboard_id: dashboard.id,
        name: dashboard.title,
        scheduled_plan_destination: emails.map((email) => ({
          type: 'email',
          address: email,
          format: LookerScheduleFormat[type],
          looker_recipient: true,
          message: '',
          apply_vis: true,
          apply_formatting: true,
        })),
        run_once: true,
        run_as_recipient: false,
        include_links: false,
        show_custom_url: false,
        long_tables: false,
        pdf_landscape: false,
        embed: false,
        timezone: 'UTC',
      }

      if (!frequency) {
        await this.sdk.ok(this.sdk.scheduled_plan_run_once(req))
        scheduled = true

        return { scheduled }
      }

      const crontab = convertFrequencyToCrontab(frequency)

      const scheduledPlan = await this.sdk.ok(
        this.sdk.create_scheduled_plan({ ...req, run_once: false, crontab }),
      )

      if (!scheduledPlan || !scheduledPlan.id) {
        throw new BadRequestException(
          LOOKER_ERROR_MESSAGE.COULD_NOT_CREATE_A_SCHEDULED_PLAN_FOR_DASHBOARD,
        )
      }

      await this.prisma.lookerSchedule.create({
        data: {
          dashboardId: dashboard.id,
          scheduleId: scheduledPlan.id,
          frequency: frequency as unknown as Prisma.InputJsonObject,
          emails,
        },
      })

      scheduled = true

      if (expiryDate) {
        // TODO: Set expiry date for scheduled plan
      }

      return { scheduled }
    } catch (error) {
      this.logger.error(
        `Failed to create Looker dashboard schedule: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_CREATE_LOOKER_DASHBOARD_SCHEDULE,
      )
    }
  }

  async deleteLookerDashboard(
    orgId: number,
    ids: string[],
  ): Promise<DeleteLookerDashboardEntity> {
    let deleted = false

    try {
      const lookerDashboardIds = (
        await this.prisma.lookerDashboard.findMany({
          where: {
            dashboardId: { in: ids },
            orgId,
          },
        })
      ).map((dashboard) => dashboard.dashboardId)

      if (lookerDashboardIds.length !== ids.length) {
        throw new NotFoundException(
          LOOKER_ERROR_MESSAGE.LOOKER_DASHBOARD_NOT_FOUND,
        )
      }

      const lookerScheduleIds = (
        await this.prisma.lookerSchedule.findMany({
          where: { dashboardId: { in: ids } },
        })
      ).map((schedule) => schedule.scheduleId)

      if (lookerScheduleIds.length > 0) {
        lookerScheduleIds.forEach(async (scheduleId) => {
          await this.sdk.ok(this.sdk.delete_scheduled_plan(scheduleId))
        })
      }

      await this.prisma.lookerSchedule.deleteMany({
        where: { dashboardId: { in: ids } },
      })

      if (lookerDashboardIds.length > 0) {
        lookerDashboardIds.forEach(async (dashboardId) => {
          await this.sdk.ok(this.sdk.delete_dashboard(dashboardId))
        })
      }

      await this.prisma.lookerDashboard.deleteMany({
        where: { dashboardId: { in: ids } },
      })

      deleted = true

      return { deleted }
    } catch (error) {
      this.logger.error(
        `Failed to delete Looker dashboard: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_DELETE_LOOKER_DASHBOARD,
      )
    }
  }

  private buildQuery(
    input: FilterLookerDashboardInput | LookerDashboardOrderByInput,
    queryBuilder: (key: string, value: any) => any,
  ) {
    return Object.entries(input)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => queryBuilder(key, value))
  }

  private buildLookerDashboardFilterQuery(filter: FilterLookerDashboardInput) {
    return this.buildQuery(filter, (key, value) => {
      switch (key) {
        case FilterLookerDashboardField.search:
          return { OR: [{ title: { contains: value, mode: 'insensitive' } }] }
        case FilterLookerDashboardField.category:
        case FilterLookerDashboardField.type:
          return { [key]: { in: value } }
      }
    })
  }

  private buildLookerDashboardOrderByQuery(
    orderBy: LookerDashboardOrderByInput,
  ): Prisma.LookerDashboardOrderByWithRelationInput[] {
    if (ObjectUtils.isEmpty(orderBy)) {
      return [{ createdAt: OrderDirection.desc }]
    }

    return this.buildQuery(orderBy, (key, value) => ({ [key]: value }))
  }

  private async createEmbedSsoParams(
    dashboard: IDashboard,
    orgId: number,
    orgName: string,
    userId: number,
    model: string,
    attributes?: object,
  ): Promise<Partial<IEmbedSsoParams>> {
    const iamUserIdQuery = Prisma.sql`
    SELECT u.id
    FROM platform_iam."User" u
    WHERE u."organizationId" = ${orgId}
    AND u."userId" = ${userId}
    and u."isDeleted" = false 
    `

    const iamUserId = await this.prisma.$queryRaw<{ id: number }[]>(
      iamUserIdQuery,
    )

    const baseUserAttributes = {
      org_id: orgId,
      iam_user_id: iamUserId[0].id || undefined,
    }

    const userAttributes = attributes
      ? { ...baseUserAttributes, ...attributes }
      : baseUserAttributes

    return {
      target_url: `https://${process.env.LOOKERSDK_EMBED_HOST}/embed/dashboards/${dashboard.id}`,
      external_user_id: `${orgName}-${orgId}`,
      first_name: `${orgName} Embed`,
      last_name: 'User',
      models: [`${model || process.env.LOOKER_MODEL}`],
      permissions: LOOKER_PERMISSIONS,
      group_ids: [],
      external_group_id: '',
      session_length: 3600,
      user_attributes: userAttributes,
      force_logout_login: true,
    }
  }

  private async sendEmail(data: {
    subject: string
    recipients: string[]
    template: string
    payload: any
  }): Promise<{
    success: boolean
    error?: any
    message?: string
  }> {
    const { subject, recipients, template, payload } = data
    if (!recipients?.length) {
      const message = 'No recipients found'
      this.logger.log(message)
      return { success: false, message }
    }

    const eventPayload = {
      pattern: 'notification.sendMail',
      data: {
        subject,
        template,
        recipients,
        payload,
      },
    }

    const eventData: IEventPublish = {
      exchange: process.env.RABBITMQ_ALARM_NOTIFICATION_EXCHANGE,
      queue: process.env.RABBITMQ_NOTIFICATION_EVENT_QUEUE,
      message: eventPayload,
    }

    try {
      this.queueService.publishEvent(eventData)
      this.logger.debug(`[Looker Schedule Email sent.`)
    } catch (e) {
      return { success: false, error: e }
    }
    return { success: true, message: 'Email sent' }
  }

  private async getAuthToken(email: string) {
    const query = `mutation GenerateAuthToken( $email: String!) {
        generateAuthToken(email: $email) {
          token
        }
      }`
    const body = {
      query,
      variables: {
        email,
      },
    }

    const {
      data: {
        generateAuthToken: { token },
      },
    } = await HttpUtils.postJson(process.env.IDENTITY_GRAPHQL_API_URI, body, {})

    return token
  }

  private async getNameByEmail(email: string, orgId: number): Promise<string> {
    const userQuery = Prisma.sql`
    SELECT
      u."firstName" 
    FROM
      platform_iam."User" u
    WHERE
      u.email = ${email}
      AND u."organizationId" = ${orgId}
      AND u."isDeleted" = FALSE 
    `
    const user = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ firstName: string }[]>(userQuery)
    return user[0]?.firstName || email.split('@')[0]
  }

  private getDrlSpendTrendDate(
    type: PerspectiveSpendTrendType,
    financialYearPeriod: { startDate: string; endDate: string },
  ): {
    lastPeriod: Date
    last2Period: Date
    totalPeriodStartDate: Date
    totalPeriodEndDate: Date
    numberOfDaysInTotalPeriod: number
    numberOfDaysSinceTotalPeriodStart: number
  } {
    if (type === PerspectiveSpendTrendType.MONTHLY) {
      return {
        lastPeriod: moment.utc().subtract(1, 'months').endOf('month').toDate(),
        last2Period: moment
          .utc()
          .subtract(2, 'months')
          .startOf('month')
          .toDate(),
        totalPeriodStartDate: moment
          .utc(financialYearPeriod.startDate)
          .toDate(),
        totalPeriodEndDate: moment.utc(financialYearPeriod.endDate).toDate(),
        // if monthly, take number of days from FY
        numberOfDaysInTotalPeriod: moment(financialYearPeriod.endDate).diff(
          moment(financialYearPeriod.startDate),
          'days',
        ),
        // if monthly, take number of days from start of FY until today
        numberOfDaysSinceTotalPeriodStart: moment().diff(
          moment(financialYearPeriod.startDate),
          'days',
        ),
      }
    } else {
      return {
        lastPeriod: moment.utc().subtract(1, 'weeks').endOf('week').toDate(),
        last2Period: moment
          .utc()
          .subtract(2, 'weeks')
          .startOf('weeks')
          .toDate(),
        // if weekly, take cost from beginning to end of month
        totalPeriodStartDate: moment.utc().startOf('month').toDate(),
        totalPeriodEndDate: moment.utc().endOf('month').toDate(),
        // if weekly, return 14 days
        numberOfDaysInTotalPeriod: 14,
        // if weekly, return number of days in current month
        numberOfDaysSinceTotalPeriodStart: moment(moment().endOf('month')).diff(
          moment().startOf('month'),
          'days',
        ),
      }
    }
  }

  private formatDrlSpendTrendData(
    monthlyBudget: number,
    type: PerspectiveSpendTrendType,
    numberOfDaysSinceTotalPeriodStart: number,
    numberOfDaysInTotalPeriod: number,
    totalPeriodCostData: {
      cost: number
    }[],
    totalCurrentPeriodCostData: {
      cost: number
      date: Date
    }[],
  ) {
    if (type === PerspectiveSpendTrendType.MONTHLY) {
      const formatCostCurrentQueryData = totalCurrentPeriodCostData.map(
        (data) => {
          return {
            cost: data.cost,
            budget: monthlyBudget,
            date: moment(data.date).format('MMMM YYYY'),
          }
        },
      )
      const costAvg =
        totalPeriodCostData[0].cost / numberOfDaysSinceTotalPeriodStart

      const forecast = costAvg * numberOfDaysInTotalPeriod
      return [
        ...formatCostCurrentQueryData,
        {
          cost: totalPeriodCostData[0].cost,
          budget: monthlyBudget * 12,
          date: 'Financial Year To Date',
        },
        {
          cost: forecast,
          budget: monthlyBudget * 12,
          date: 'Financial Year Forecast',
        },
      ]
    } else {
      const formatCostCurrentQueryData = totalCurrentPeriodCostData.map(
        (data, index) => {
          const formattedDate = index === 0 ? 'Last 2 Weeks' : 'Last Week'
          return {
            cost: data.cost,
            budget: monthlyBudget / 4,
            date: formattedDate,
          }
        },
      )
      const totalCostIn2CurrentPeriods = totalCurrentPeriodCostData.reduce(
        (acc, data) => acc + data.cost,
        0,
      )

      const costAvg =
        totalCostIn2CurrentPeriods / numberOfDaysSinceTotalPeriodStart
      const forecast = costAvg * numberOfDaysInTotalPeriod
      return [
        ...formatCostCurrentQueryData,
        {
          cost: totalPeriodCostData[0].cost,
          budget: monthlyBudget,
          date: 'Month To Date',
        },
        {
          cost: forecast,
          budget:
            monthlyBudget +
            formatCostCurrentQueryData[0].budget * numberOfDaysInTotalPeriod,
          date: 'Forecast This Month',
        },
      ]
    }
  }

  async getDrlSpendTrendData(
    orgId: number,
    type: PerspectiveSpendTrendType,
    filters?: {
      unit_head?: string[]
      unit?: string[]
      master_tag?: string[]
      providers?: string[]
    },
    financialYearPeriod?: {
      startDate: string
      endDate: string
    },
  ): Promise<
    {
      cost: number
      budget: number
      date: string
    }[]
  > {
    if (orgId !== Number(process.env.DRL_ORG_ID)) {
      throw new BadRequestException('This organization is not supported yet')
    }

    const provider_filter = filters?.providers
      ? Prisma.sql`AND provider IN (${Prisma.join(filters.providers)})`
      : Prisma.sql`AND TRUE`

    const unit_head_filter = filters?.unit_head
      ? Prisma.sql`AND unit_head IN (${Prisma.join(filters.unit_head)})`
      : Prisma.sql`AND TRUE`

    const unit_filter = filters?.unit
      ? Prisma.sql`AND unit IN (${Prisma.join(filters.unit)})`
      : Prisma.sql`AND TRUE`

    const master_tag_filter = filters?.master_tag
      ? Prisma.sql`AND master_tag IN (${Prisma.join(filters.unit)})`
      : Prisma.sql`AND TRUE`

    const {
      lastPeriod,
      last2Period,
      totalPeriodStartDate,
      totalPeriodEndDate,
      numberOfDaysInTotalPeriod,
      numberOfDaysSinceTotalPeriodStart,
    } = this.getDrlSpendTrendDate(type, financialYearPeriod)

    const queryTable =
      type === PerspectiveSpendTrendType.MONTHLY
        ? Prisma.sql`cloud_provider_driver.view_drl_monthly_spend_trend`
        : Prisma.sql`cloud_provider_driver.view_drl_weekly_spend_trend`

    const budgetQuery = Prisma.sql`
    SELECT
      COALESCE(sum(dmpbv.amount),
      0) AS "budget"
    FROM
      platform_budget.drl_monthly_perspective_budget_view dmpbv
    LEFT JOIN platform_iam."Product" p ON
      p.id = dmpbv."productId"
    LEFT JOIN cloud_provider_driver.drl_mv_master_tag_map dmmtm ON
      p."name" = dmmtm.project
    WHERE
      TRUE
      AND (dmpbv."startDate" <= ${totalPeriodStartDate}
        OR dmpbv."expiryDate" >= ${totalPeriodEndDate})
      ${unit_head_filter}
      ${unit_filter}
      ${master_tag_filter}
  `
    const budget = await this.prisma.$queryRaw<{ budget: number }[]>(
      budgetQuery,
    )

    const costCurrentPeriodQuery = Prisma.sql`
    SELECT
      "date" ,
      sum(vdmst.total_cost_after_allocation_without_tax) AS "cost"
      FROM ${queryTable} vdmst 
      WHERE TRUE 
      ${unit_head_filter}
      ${unit_filter}
      ${master_tag_filter}
      ${provider_filter}
      AND vdmst."date" BETWEEN ${last2Period} AND ${lastPeriod}
      GROUP BY "date" 
      ORDER BY "date" ASC
    `

    const costCurrentPeriod = await this.prisma.$queryRaw<
      { cost: number; date: Date }[]
    >(costCurrentPeriodQuery)

    const totalPeriodQuery = Prisma.sql`
    SELECT
      sum(vdmst.total_cost_after_allocation_without_tax) AS "cost"
    FROM
      ${queryTable} vdmst
    WHERE
      TRUE
      ${unit_head_filter}
      ${unit_filter}
      ${master_tag_filter}
      AND vdmst."date" BETWEEN ${totalPeriodStartDate} AND ${totalPeriodEndDate}
    `

    const totalPeriodCostData = await this.prisma.$queryRaw<
      {
        cost: number
      }[]
    >(totalPeriodQuery)

    const result = this.formatDrlSpendTrendData(
      budget[0].budget,
      type,
      numberOfDaysSinceTotalPeriodStart,
      numberOfDaysInTotalPeriod,
      totalPeriodCostData,
      costCurrentPeriod,
    )

    return result
  }

  private async getOrgSlug(orgId: number): Promise<string> {
    const query = Prisma.sql`
    SELECT o."slugId" 
    FROM platform_iam."Organization" o 
    WHERE o.id = ${orgId}
    AND o."isDeleted" = FALSE 
    `
    const slugId = await this.prisma
      .connectSlaveDB()
      .$queryRaw<{ slugId: string }[]>(query)

    return slugId[0].slugId
  }

  async sendDrlSpendTrendEmail(
    orgId: number,
    emails: string[],
    dashboardId: string,
    type: PerspectiveSpendTrendType,
    filters?: {
      unit_head?: string[]
      unit?: string[]
      master_tag?: string[]
    },
    financialYearPeriod?: {
      startDate: string
      endDate: string
    },
  ) {
    const data = await this.getDrlSpendTrendData(
      orgId,
      type,
      filters,
      financialYearPeriod,
    )

    for (const email of emails) {
      try {
        const emailName = await this.getNameByEmail(email, orgId)
        const authToken = await this.getAuthToken(email)

        if (!authToken) {
          continue
        }

        // TODO: Add session token to bypass login
        const nextUrl = `${process.env.NEXT_PUBLIC_FE_APP_URL}/dashboard`
        const redirectUrl = `${process.env.NEXT_PUBLIC_FE_APP_URL}/api/auth/token?token=${authToken}&next=${nextUrl}`

        const payload = {
          type,
          costsData: data,
          name: emailName,
          redirectUrl,
        }

        const subject = 'Cloudverse Spend Trend Report'
        const template = 'REPORT_PERSPECTIVE_SPEND_TREND'
        const recipients = emails
        await this.sendEmail({ subject, recipients, template, payload })
      } catch (e) {
        throw new BadRequestException(
          `Failed to send email to ${email}: ${e.message}`,
        )
      }
    }

    return 'Successfully sent email'
  }

  async getDataTransferDashboards(
    orgId: number,
  ): Promise<DataTransferDashboardEntity[]> {
    try {
      const results = []

      // Check each provider's fixed dashboard ID
      for (const [provider, dashboardId] of Object.entries(
        DATA_TRANSFER_DASHBOARD_IDS,
      )) {
        const dashboard = await this.prisma.lookerDashboard.findFirst({
          where: {
            orgId,
            dashboardId,
          },
        })

        if (dashboard) {
          results.push({
            provider,
            dashboardId,
          })
        }
      }

      // If no dashboards found, return all provider dashboard IDs
      if (results.length === 0) {
        return Object.entries(DATA_TRANSFER_DASHBOARD_IDS).map(
          ([provider, dashboardId]) => ({
            provider,
            dashboardId,
          }),
        )
      }

      return results
    } catch (error) {
      this.logger.error(
        `Failed to get data transfer dashboards: ${JSON.stringify(error)}`,
      )
      throw new BadRequestException(
        LOOKER_ERROR_MESSAGE.FAILED_TO_GET_DATA_TRANSFER_DASHBOARDS,
      )
    }
  }
}
