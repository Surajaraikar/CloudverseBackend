import { Injectable, Logger } from '@nestjs/common'
import { CreateManyAwsBillingReportDto } from './dto/create-aws-billing-report.dto'
import { PrismaService } from '@modules/prisma/prisma.service'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { CloudProvider, Integration, Prisma } from '@prisma/client'
import {
  CostExplorerClient,
  Dimension,
  GetCostAndUsageCommand,
  GetCostAndUsageCommandInput,
  Granularity,
  GroupDefinitionType,
  Metric,
} from '@aws-sdk/client-cost-explorer'
import DateUtil from '@utils/date.util'
import { DateRange } from '@common/entities/date-range.entity'
import { group } from 'console'
import moment from 'moment'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'

@Injectable()
export class AwsBillingReportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {}
  private logger = new Logger(AwsBillingReportService.name)

  async syncCreditForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const groupByRecordTypeInput = {
        ...baseGetCostAndUsageInput,
        GroupBy: [
          {
            Type: GroupDefinitionType.DIMENSION,
            Key: Dimension.RECORD_TYPE,
          },
        ],
      }
      const costBreakByRecordTypeCmd = new GetCostAndUsageCommand(
        groupByRecordTypeInput,
      )
      const costBreakByRecordTypeRes = await client.send(
        costBreakByRecordTypeCmd,
      )
      const costBreakByRecordTypeResultByTime =
        costBreakByRecordTypeRes.ResultsByTime
      const batchOperations = []
      await Promise.all(
        costBreakByRecordTypeResultByTime.map(async (costBreakByRecordType) => {
          const { Groups, TimePeriod } = costBreakByRecordType
          const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
          await Promise.all(
            Groups.map(async (group) => {
              const lineItemName = group.Keys[0]
              const unblendedCost =
                Number(group.Metrics['UnblendedCost'].Amount) || 0
              const netUnblendedCost =
                Number(group.Metrics['NetUnblendedCost'].Amount) || 0
              const amortizedCost =
                Number(group.Metrics['AmortizedCost'].Amount) || 0
              const netAmortizedCost =
                Number(group.Metrics['NetAmortizedCost'].Amount) || 0
              const blendedCost =
                Number(group.Metrics['BlendedCost'].Amount) || 0
              if (netUnblendedCost < 0 || unblendedCost < 0) {
                const creditRecords: Prisma.AwsBillingReportCreateManyInput = {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  unblendedCost,
                  netUnblendedCost,
                  amortizedCost,
                  netAmortizedCost,
                  blendedCost,
                  date,
                }
                const upsertQuery = this.prisma.awsBillingReport.upsert({
                  where: {
                    integrationId_orgId_lineItemName_date: {
                      integrationId: integration.id,
                      orgId,
                      lineItemName,
                      date,
                    },
                  },
                  create: creditRecords,
                  update: {
                    unblendedCost,
                    netUnblendedCost,
                    amortizedCost,
                    netAmortizedCost,
                    blendedCost,
                  },
                })
                batchOperations.push(upsertQuery)
              }
            }),
          )
        }),
      )
      await this.prisma.connectMasterDB().$transaction(batchOperations)
    } catch (e) {
      this.logger.error({
        message: 'Error in syncCreditForDRL',
        e,
      })
    }
  }

  async syncBaselineForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const baselineInfraInput: GetCostAndUsageCommandInput = {
        ...baseGetCostAndUsageInput,
        Filter: {
          And: [
            {
              Not: {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: ['Tax'],
                },
              },
            },

            {
              Tags: {
                Key: 'Project',
                Values: [
                  'BASEINE-INFRA',
                  'BASELINE-INFRA',
                  'BASELINEINFRA',
                  'BASELNE-INFRA',
                  'Baseline-Infra',
                  'Baseline-nfra',
                  'Baseline_Infra',
                  'DRL-BASELINE-INFRA',
                ],
              },
            },
          ],
        },
      }
      const costBaselineCmd = new GetCostAndUsageCommand(baselineInfraInput)
      const costBaselineRes = await client.send(costBaselineCmd)
      const costBaselineResultByTime = costBaselineRes.ResultsByTime
      if (costBaselineResultByTime.length > 0) {
        const batchOperations = []
        await Promise.all(
          costBaselineResultByTime.map(async (result) => {
            const { Total, TimePeriod } = result
            const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
            const lineItemName = 'Baseline Infra'
            const unblendedCost = Number(Total['UnblendedCost'].Amount) || 0
            const netUnblendedCost =
              Number(Total['NetUnblendedCost'].Amount) || 0
            const amortizedCost = Number(Total['AmortizedCost'].Amount) || 0
            const netAmortizedCost =
              Number(Total['NetAmortizedCost'].Amount) || 0
            const blendedCost = Number(Total['BlendedCost'].Amount) || 0
            const baselineRecords: Prisma.AwsBillingReportCreateManyInput = {
              integrationId: integration.id,
              orgId,
              lineItemName,
              unblendedCost,
              netUnblendedCost,
              amortizedCost,
              netAmortizedCost,
              blendedCost,
              date,
            }
            const upsertQuery = this.prisma.awsBillingReport.upsert({
              where: {
                integrationId_orgId_lineItemName_date: {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  date,
                },
              },
              create: baselineRecords,
              update: {
                unblendedCost,
                netUnblendedCost,
                amortizedCost,
                netAmortizedCost,
                blendedCost,
              },
            })
            batchOperations.push(upsertQuery)
          }),
        )
        await this.prisma.connectMasterDB().$transaction(batchOperations)
      }
    } catch (e) {
      this.logger.error({
        message: 'Error in syncBaselineForDRL',
        e,
      })
    }
  }

  async syncUnallocatedForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const unAllocatedInput: GetCostAndUsageCommandInput = {
        ...baseGetCostAndUsageInput,
        Filter: {
          And: [
            {
              Not: {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: ['Tax'],
                },
              },
            },
            {
              Not: {
                Dimensions: {
                  Key: Dimension.RECORD_TYPE,
                  Values: [
                    'Credit',
                    'SavingsPlanNegation',
                    'Enterprise Discount Program Discount',
                    'Private Rate Card Discount',
                    'Refund',
                  ],
                },
              },
            },
            {
              Tags: {
                Key: 'Project',
                Values: [''],
              },
            },
            {
              Dimensions: {
                Key: Dimension.BILLING_ENTITY,
                Values: ['AWS'],
              },
            },
          ],
        },
      }
      const costUnallocatedCmd = new GetCostAndUsageCommand(unAllocatedInput)
      const costUnallocatedRes = await client.send(costUnallocatedCmd)
      const costUnallocatedResultByTime = costUnallocatedRes.ResultsByTime
      if (costUnallocatedResultByTime.length > 0) {
        const batchOperations = []
        await Promise.all(
          costUnallocatedResultByTime.map(async (result) => {
            const { Total, TimePeriod } = result
            const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
            const lineItemName = 'Unallocated'
            const unblendedCost = Number(Total['UnblendedCost'].Amount) || 0
            const netUnblendedCost =
              Number(Total['NetUnblendedCost'].Amount) || 0
            const amortizedCost = Number(Total['AmortizedCost'].Amount) || 0
            const netAmortizedCost =
              Number(Total['NetAmortizedCost'].Amount) || 0
            const blendedCost = Number(Total['BlendedCost'].Amount) || 0

            const unallocatedRecords: Prisma.AwsBillingReportCreateManyInput = {
              integrationId: integration.id,
              orgId,
              lineItemName,
              unblendedCost,
              netUnblendedCost,
              amortizedCost,
              netAmortizedCost,
              blendedCost,
              date,
            }
            const upsertQuery = this.prisma.awsBillingReport.upsert({
              where: {
                integrationId_orgId_lineItemName_date: {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  date,
                },
              },
              create: unallocatedRecords,
              update: {
                unblendedCost,
                netUnblendedCost,
                amortizedCost,
                netAmortizedCost,
                blendedCost,
              },
            })
            batchOperations.push(upsertQuery)
          }),
        )
        await this.prisma.connectMasterDB().$transaction(batchOperations)
      }
    } catch (e) {
      this.logger.error({
        message: 'Error in syncUnallocatedForDRL',
        e,
      })
    }
  }

  async syncProjectsForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const projectsInput: GetCostAndUsageCommandInput = {
        ...baseGetCostAndUsageInput,
        Filter: {
          And: [
            {
              Not: {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: ['Tax'],
                },
              },
            },

            {
              Not: {
                Tags: {
                  Key: 'Project',
                  Values: [
                    '',
                    'BASEINE-INFRA',
                    'BASELINE-INFRA',
                    'BASELINEINFRA',
                    'BASELNE-INFRA',
                    'Baseline-Infra',
                    'Baseline-nfra',
                    'Baseline_Infra',
                    'DRL-BASELINE-INFRA',
                  ],
                },
              },
            },
          ],
        },
      }
      const costProjectsCmd = new GetCostAndUsageCommand(projectsInput)
      const costProjectsRes = await client.send(costProjectsCmd)
      const costProjectsResultByTime = costProjectsRes.ResultsByTime
      if (costProjectsResultByTime.length > 0) {
        const batchOperations = []
        await Promise.all(
          costProjectsResultByTime.map(async (result) => {
            const { Total, TimePeriod } = result
            const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
            const lineItemName = 'Projects Cost'
            const unblendedCost = Number(Total['UnblendedCost'].Amount) || 0
            const netUnblendedCost =
              Number(Total['NetUnblendedCost'].Amount) || 0
            const amortizedCost = Number(Total['AmortizedCost'].Amount) || 0
            const netAmortizedCost =
              Number(Total['NetAmortizedCost'].Amount) || 0
            const blendedCost = Number(Total['BlendedCost'].Amount) || 0
            const projectsRecords: Prisma.AwsBillingReportCreateManyInput = {
              integrationId: integration.id,
              orgId,
              lineItemName,
              unblendedCost,
              netUnblendedCost,
              amortizedCost,
              netAmortizedCost,
              blendedCost,
              date,
            }
            const upsertQuery = this.prisma.awsBillingReport.upsert({
              where: {
                integrationId_orgId_lineItemName_date: {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  date,
                },
              },
              create: projectsRecords,
              update: {
                unblendedCost,
                netUnblendedCost,
                amortizedCost,
                netAmortizedCost,
                blendedCost,
              },
            })
            batchOperations.push(upsertQuery)
          }),
        )
        await this.prisma.connectMasterDB().$transaction(batchOperations)
      }
    } catch (e) {
      this.logger.error({
        message: 'Error in syncProjectsForDRL',
        e,
      })
    }
  }

  async syncMarketplaceForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const marketplaceInput: GetCostAndUsageCommandInput = {
        ...baseGetCostAndUsageInput,
        Filter: {
          And: [
            {
              Not: {
                Dimensions: {
                  Key: Dimension.SERVICE,
                  Values: ['Tax'],
                },
              },
            },
            {
              Dimensions: {
                Key: Dimension.BILLING_ENTITY,
                Values: ['AWS Marketplace'],
              },
            },
          ],
        },
      }
      const costMarketplaceCmd = new GetCostAndUsageCommand(marketplaceInput)
      const costMarketplaceRes = await client.send(costMarketplaceCmd)
      const costMarketplaceResultByTime = costMarketplaceRes.ResultsByTime
      if (costMarketplaceResultByTime.length > 0) {
        const batchOperations = []
        await Promise.all(
          costMarketplaceResultByTime.map(async (result) => {
            const { Total, TimePeriod } = result
            const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
            const lineItemName = 'AWS Marketplace Cost'
            const unblendedCost = Number(Total['UnblendedCost'].Amount) || 0
            const netUnblendedCost =
              Number(Total['NetUnblendedCost'].Amount) || 0
            const amortizedCost = Number(Total['AmortizedCost'].Amount) || 0
            const netAmortizedCost =
              Number(Total['NetAmortizedCost'].Amount) || 0
            const blendedCost = Number(Total['BlendedCost'].Amount) || 0
            const marketplaceRecords: Prisma.AwsBillingReportCreateManyInput = {
              integrationId: integration.id,
              orgId,
              lineItemName,
              unblendedCost,
              netUnblendedCost,
              amortizedCost,
              netAmortizedCost,
              blendedCost,
              date,
            }
            const upsertQuery = this.prisma.awsBillingReport.upsert({
              where: {
                integrationId_orgId_lineItemName_date: {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  date,
                },
              },
              create: marketplaceRecords,
              update: {
                unblendedCost,
                netUnblendedCost,
                amortizedCost,
                netAmortizedCost,
                blendedCost,
              },
            })
            batchOperations.push(upsertQuery)
          }),
        )
        await this.prisma.connectMasterDB().$transaction(batchOperations)
      }
    } catch (e) {
      this.logger.error({
        message: 'Error in syncMarketplaceForDRL',
        e,
      })
    }
  }

  async syncTaxForDRL(
    baseGetCostAndUsageInput: GetCostAndUsageCommandInput,
    orgId: number,
    integration: Integration,
    client: CostExplorerClient,
  ): Promise<void> {
    try {
      const taxInput: GetCostAndUsageCommandInput = {
        ...baseGetCostAndUsageInput,
        Filter: {
          Dimensions: {
            Key: Dimension.SERVICE,
            Values: ['Tax'],
          },
        },
      }
      const costTaxCmd = new GetCostAndUsageCommand(taxInput)
      const costTaxRes = await client.send(costTaxCmd)
      const costTaxResultByTime = costTaxRes.ResultsByTime
      if (costTaxResultByTime.length > 0) {
        const batchOperations = []
        await Promise.all(
          costTaxResultByTime.map(async (result) => {
            const { Total, TimePeriod } = result
            const date = moment.utc(TimePeriod.Start).startOf('date').toDate()
            const lineItemName = 'Tax'
            const unblendedCost = Number(Total['UnblendedCost'].Amount) || 0
            const netUnblendedCost =
              Number(Total['NetUnblendedCost'].Amount) || 0
            const amortizedCost = Number(Total['AmortizedCost'].Amount) || 0
            const netAmortizedCost =
              Number(Total['NetAmortizedCost'].Amount) || 0
            const blendedCost = Number(Total['BlendedCost'].Amount) || 0
            const taxRecords: Prisma.AwsBillingReportCreateManyInput = {
              integrationId: integration.id,
              orgId,
              lineItemName,
              unblendedCost,
              netUnblendedCost,
              amortizedCost,
              netAmortizedCost,
              blendedCost,
              date,
            }
            const upsertQuery = this.prisma.awsBillingReport.upsert({
              where: {
                integrationId_orgId_lineItemName_date: {
                  integrationId: integration.id,
                  orgId,
                  lineItemName,
                  date,
                },
              },
              create: taxRecords,
              update: {
                unblendedCost,
                netUnblendedCost,
                amortizedCost,
                netAmortizedCost,
                blendedCost,
              },
            })
            batchOperations.push(upsertQuery)
          }),
        )
        await this.prisma.connectMasterDB().$transaction(batchOperations)
      }
    } catch (e) {
      this.logger.error({
        message: 'Error in syncTaxForDRL',
        e,
      })
    }
  }

  // TODO: Support only for DRL first
  async createMany(
    orgId: number,
    fromDate: string,
    toDate: string,
  ): Promise<any> {
    this.logger.debug('Creating many billing reports')
    const { formatStartDate, formatEndDate } = DateUtil.getFormattedDates(
      fromDate,
      toDate,
    )
    const parentAccounts = await this.prisma.integration.findMany({
      where: {
        orgId,
        provider: CloudProvider.AWS,
        isDeleted: false,
        isConnected: true,
        parentId: null,
      },
    })
    for (const integration of parentAccounts) {
      const credentials = await this.cloudAuthAwsService.getAwsCredentials(
        integration,
      )
      const client = new CostExplorerClient({
        region: AwsRegionsEnum.VIRGINIA,
        credentials,
      })
      const baseGetCostAndUsageInput: GetCostAndUsageCommandInput = {
        TimePeriod: {
          Start: formatStartDate,
          End: formatEndDate,
        },
        Granularity: Granularity.MONTHLY,
        Metrics: [
          Metric.UNBLENDED_COST,
          Metric.NET_UNBLENDED_COST,
          Metric.AMORTIZED_COST,
          Metric.NET_AMORTIZED_COST,
          Metric.BLENDED_COST,
        ],
        NextPageToken: undefined,
      }
      await Promise.all([
        this.syncCreditForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
        this.syncBaselineForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
        this.syncUnallocatedForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
        this.syncProjectsForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
        this.syncMarketplaceForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
        this.syncTaxForDRL(
          baseGetCostAndUsageInput,
          orgId,
          integration,
          client,
        ),
      ])
    }
  }
}
