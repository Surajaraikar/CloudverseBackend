import {
  DescribeAddressesCommand,
  DescribeImagesCommand,
  DescribeInstancesCommand,
  DescribeInstancesCommandInput,
  DescribeNetworkAclsCommand,
  DescribeNetworkInterfacesCommand,
  DescribeNetworkInterfacesRequest,
  DescribeRegionsCommand,
  DescribeRouteTablesCommand,
  DescribeRouteTablesCommandInput,
  DescribeSecurityGroupsCommand,
  DescribeSecurityGroupsCommandInput,
  DescribeSnapshotsCommand,
  DescribeSubnetsCommand,
  DescribeSubnetsCommandInput,
  DescribeVolumesCommand,
  DescribeVolumesCommandInput,
  DescribeVpcsCommand,
  DescribeVpcsCommandInput,
  EC2Client,
  Filter,
  NetworkAcl,
  Reservation,
  RouteTable,
  SecurityGroup,
  Subnet,
  Volume,
  Vpc,
} from '@aws-sdk/client-ec2'
import {
  DescribeKeyCommand,
  KeyListEntry,
  KMSClient,
  ListAliasesCommand,
  ListAliasesRequest,
  ListKeysCommand,
  ListKeysCommandInput,
} from '@aws-sdk/client-kms'
import {
  DBProxyTarget,
  DescribeDBInstancesCommand,
  DescribeDBInstancesCommandInput,
  DescribeDBProxiesCommand,
  DescribeDBProxiesRequest,
  DescribeDBProxyTargetsCommand,
  DescribeDBSnapshotsCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import {
  HostedZone,
  ListHostedZonesCommand,
  ListHostedZonesCommandInput,
  Route53Client,
} from '@aws-sdk/client-route-53'
import {
  Bucket,
  GetBucketLocationCommand,
  GetBucketTaggingCommand,
  GetBucketTaggingCommandOutput,
  ListBucketsCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { AwsRegionsEnumV2 } from '@common/enums/aws-regions.enum'
import { AwsCredentialsInterface } from '@common/interfaces/aws-credentials.interface'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration, Prisma } from '@prisma/client'
import { AliasListEntry } from 'aws-sdk/clients/kms'
import { isEmpty } from 'lodash'

import {
  ApiGatewayV2Client,
  GetApisCommand,
  GetApisRequest,
} from '@aws-sdk/client-apigatewayv2'
import {
  DescribeListenersCommand,
  DescribeLoadBalancersCommand,
  DescribeLoadBalancersCommandInput,
  DescribeRulesCommand,
  DescribeRulesCommandOutput,
  DescribeTargetGroupsCommand,
  DescribeTargetHealthCommand,
  ElasticLoadBalancingV2Client,
} from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  ElbListenerReport,
  ElbTargetGroupReport,
  EventBridgeReport,
  KMSReport,
  LambdaReport,
  LoadBalancerReport,
  RdsProxiesWithTargetGroup,
  ReportServiceType,
  SubnetDetail,
  VpcDetail,
} from './entities/aws-services-report.entity'

import {
  ListRulesCommand,
  ListRulesCommandInput,
  ListTargetsByRuleCommand,
} from '@aws-sdk/client-cloudwatch-events'
import {
  EventSourceMappingConfiguration,
  GetFunctionCommand,
  GetFunctionCommandInput,
  LambdaClient,
  ListEventSourceMappingsCommand,
  ListEventSourceMappingsCommandInput,
  ListFunctionsCommand,
  ListFunctionsCommandInput,
} from '@aws-sdk/client-lambda'
import {
  ListSecretsCommand,
  SecretListEntry,
  SecretsManagerClient,
} from '@aws-sdk/client-secrets-manager'

import {
  APIGatewayClient,
  GetRestApisCommand,
  GetRestApisRequest,
} from '@aws-sdk/client-api-gateway'
import {
  DLMClient,
  GetLifecyclePoliciesCommand,
  GetLifecyclePolicyCommand,
} from '@aws-sdk/client-dlm'
import {
  EventBridgeClient,
  ListTargetsByRuleCommandInput,
  Rule,
  Target,
} from '@aws-sdk/client-eventbridge'
import {
  AWS_APIGATEWAY_REGIONS,
  AWS_COMMON_SERVICES_REGIONS,
} from '@common/constants/aws-inventory/api-gateway.constant'
import { DateRange } from '@common/entities/date-range.entity'
import { ENV_DEPLOY } from '@common/enums/utils.enum'
import IntegrationUtils from '@utils/integration.utils'
import moment from 'moment'
import { IntegrationStatus } from '@generated/prisma-nestjs-graphql/prisma/integration-status.enum'

@Injectable()
export class AwsServicesReportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {}
  private logger = new Logger(AwsServicesReportService.name)

  async findAWSIntegrations(orgId: number) {
    const awsIntegrations = await this.prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        provider: CloudProvider.AWS,
        isDeleted: false,
        status: IntegrationStatus.ACTIVE,
      },
    })
    return awsIntegrations
  }

  storeEC2Reports(
    reservations: Reservation[],
    integrationId: number,
    orgId: number,
    region: string,
  ) {
    const batchOperations = reservations.map((reservation) => {
      const serviceId = `${ReportServiceType.EC2}/${reservation.ReservationId}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integrationId,
          orgId,
        },
      }
      const data: Prisma.AwsServicesReportCreateManyInput = {
        service: ReportServiceType.EC2,
        regionId: region,
        specific_attributes: reservation as Prisma.JsonValue,
        integrationId: integrationId,
        orgId,
        serviceId: serviceId,
      }

      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: data.specific_attributes,
        },
        create: data,
      })
    })
    return batchOperations
  }
  private async getEC2Regions(orgId: number): Promise<string[]> {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const results = []
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          const credentials: AwsCredentialsInterface =
            await this.cloudAuthAwsService.getAwsCredentials(integration)
          const client = new EC2Client({
            region: 'ap-southeast-1',
            credentials,
          })
          const command = new DescribeRegionsCommand({
            AllRegions: true,
          })
          const response = await client.send(command)

          results.push(...response.Regions.map((region) => region.RegionName))
        }),
      )
      const uniqueResults = [...new Set(results)]
      return uniqueResults
    } catch (e) {
      this.logger.error('Error in getEC2Regions', e)
    }
  }

  async getEC2Instances(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)

      const deleteQuery = this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.EC2,
        },
      })

      const allBatchOperations = []

      // Parallel execution for each AWS integration
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          // Parallel execution for each region within an integration
          await Promise.all(
            regions.map(async (region) => {
              let client: EC2Client
              let credentials: AwsCredentialsInterface

              try {
                credentials = await this.cloudAuthAwsService.getAwsCredentials(
                  integration,
                )
                client = new EC2Client({
                  region,
                  credentials,
                })

                const input: DescribeInstancesCommandInput = {
                  NextToken: undefined,
                }

                do {
                  try {
                    const command = new DescribeInstancesCommand(input)
                    const response = await client.send(command)

                    if (response.Reservations.length > 0) {
                      const upsertQuery = this.storeEC2Reports(
                        response.Reservations,
                        integration.id,
                        orgId,
                        region,
                      )
                      allBatchOperations.push(...upsertQuery)
                    }

                    input.NextToken = response.NextToken
                  } catch (e) {
                    // Optional: You could break here to avoid continuing with the loop on error
                    break
                  }
                } while (input.NextToken)
              } catch (e) {
                this.logger.error({
                  message: `❌ EC2 - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
                // Continue with other regions
                return
              }

              if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                this.logger.log({
                  message: `✅ EC2 - integration: ${integration.id} - region: ${region}`,
                })
              }
            }),
          )
        }),
      )

      // avoid losing data when failed
      if (allBatchOperations.length > 0) {
        allBatchOperations.unshift(deleteQuery)
        await this.prisma.connectMasterDB().$transaction(allBatchOperations)
      }
      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeSecurityGroupReports(
    securityGroupResult: SecurityGroup[],
    client: EC2Client,
    integrationId: number,
    orgId: number,
    region: string,
  ) {
    const batchOperations = []
    await Promise.all(
      securityGroupResult.map(async (securityGroup) => {
        const niParams: DescribeNetworkInterfacesRequest = {
          Filters: [
            {
              Name: 'group-id',
              Values: [securityGroup.GroupId],
            },
          ],
          NextToken: undefined,
        }
        const networkIntefaceResult = []
        do {
          const niCommand = new DescribeNetworkInterfacesCommand(niParams)
          const niResponse = await client.send(niCommand)
          networkIntefaceResult.push(...niResponse.NetworkInterfaces)
          niParams.NextToken = niResponse.NextToken
        } while (niParams.NextToken)
        const securityObj = {
          ...securityGroup,
          networkInteface: networkIntefaceResult,
        }
        const serviceId = `${ReportServiceType.SecurityGroups}/${securityGroup.GroupId}`
        const where: Prisma.AwsServicesReportWhereUniqueInput = {
          serviceId_integrationId_orgId: {
            serviceId: serviceId,
            integrationId,
            orgId,
          },
        }

        const record = {
          service: ReportServiceType.SecurityGroups,
          regionId: region,
          specific_attributes: securityObj as unknown as Prisma.JsonValue,
          integrationId: integrationId,
          orgId,
          serviceId: serviceId,
        }

        batchOperations.push(
          this.prisma.awsServicesReport.upsert({
            where,
            update: {
              specific_attributes: record.specific_attributes,
            },
            create: record,
          }),
        )
      }),
    )
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getSecurityGroups(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)

      // Parallel execution for each AWS integration
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          // Parallel execution for each region within an integration
          await Promise.all(
            regions.map(async (region) => {
              let client: EC2Client
              let credentials: AwsCredentialsInterface

              try {
                credentials = await this.cloudAuthAwsService.getAwsCredentials(
                  integration,
                )
                client = new EC2Client({
                  region,
                  credentials,
                })

                const securityGroupInput: DescribeSecurityGroupsCommandInput = {
                  NextToken: undefined,
                }
                const securityGroupResult = []

                do {
                  try {
                    const seCommand = new DescribeSecurityGroupsCommand(
                      securityGroupInput,
                    )
                    const seResponse = await client.send(seCommand)

                    securityGroupResult.push(...seResponse.SecurityGroups)
                    securityGroupInput.NextToken = seResponse.NextToken
                  } catch (e) {
                    break
                  }
                } while (securityGroupInput.NextToken)

                if (securityGroupResult.length > 0) {
                  await this.storeSecurityGroupReports(
                    securityGroupResult,
                    client,
                    integration.id,
                    orgId,
                    region,
                  )
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ Security Groups - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
                // Continue with other regions
                return
              }
              if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                this.logger.log({
                  message: `✅ Security Groups - integration: ${integration.id} - region: ${region}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getDbProxyTargetGroup(
    client: RDSClient,
    proxyName: string,
  ): Promise<DBProxyTarget[]> {
    try {
      const command = new DescribeDBProxyTargetsCommand({
        DBProxyName: proxyName,
      })
      const response = await client.send(command)

      return response.Targets
    } catch (error) {
      console.error(
        `Error fetching target groups for proxy ${proxyName}:`,
        error,
      )
      throw error
    }
  }

  async getRdsDbProxies(orgId: number): Promise<RdsProxiesWithTargetGroup[]> {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)

      // list instances regions
      const regions = await this.getEC2Regions(orgId)
      const res: RdsProxiesWithTargetGroup[] = []

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          // Parallel execution for each region within an integration
          await Promise.all(
            regions.map(async (region) => {
              let client: RDSClient
              let credentials: AwsCredentialsInterface

              try {
                credentials = await this.cloudAuthAwsService.getAwsCredentials(
                  integration,
                )
                client = new RDSClient({
                  region,
                  credentials,
                })

                const proxiesInput: DescribeDBProxiesRequest = {
                  Marker: undefined,
                }

                do {
                  try {
                    const dbInstanceCmd = new DescribeDBProxiesCommand(
                      proxiesInput,
                    )
                    const response = await client.send(dbInstanceCmd)

                    const proxies = response.DBProxies

                    const detailProxies = await Promise.all(
                      proxies.map(async (item) => {
                        const proxyName = item.DBProxyName
                        const TargetGroups = await this.getDbProxyTargetGroup(
                          client,
                          proxyName,
                        )

                        return {
                          ...item,
                          TargetGroups,
                        }
                      }),
                    )

                    res.push(...detailProxies)

                    proxiesInput.Marker = response.Marker
                  } catch (e) {
                    break
                  }
                } while (proxiesInput.Marker)
              } catch (e) {
                this.logger.error({
                  message: `❌ getRdsDbProxies - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
                return
              }
            }),
          )
        }),
      )
      return res
    } catch (e) {
      this.logger.error('GetRdsDbProxies Error: ', e)
      return []
    }
  }

  async getRdsSnapshot(client: RDSClient, dbInstanceArn: string) {
    try {
      const command = new DescribeDBSnapshotsCommand({
        DBInstanceIdentifier: dbInstanceArn,
      })
      const response = await client.send(command)
      return response.DBSnapshots
    } catch (e) {
      this.logger.error('Error in getRdsSnapshot', e)
    }
  }

  async getRds(orgId: number) {
    try {
      const dbProxy = []

      const getAllProxies = await this.getRdsDbProxies(orgId)

      getAllProxies.forEach((proxy) => {
        if (proxy.TargetGroups.length) {
          proxy.TargetGroups.forEach((target) => {
            dbProxy.push({
              proxyArn: proxy.DBProxyArn,
              proxyStatus: proxy.Status,
              proxyName: proxy.DBProxyName,
              rdsArn: target.RdsResourceId,
            })
          })
        }
      })

      const awsIntegrations = await this.findAWSIntegrations(orgId)
      // list instances regions
      const regions = await this.getEC2Regions(orgId)
      const deleteQuery = this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.RDS,
        },
      })
      const allBatchOperations = [deleteQuery]
      // Parallel execution for each AWS integration
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          // Parallel execution for each region within an integration
          await Promise.all(
            regions.map(async (region) => {
              let client: RDSClient
              let credentials: AwsCredentialsInterface

              try {
                credentials = await this.cloudAuthAwsService.getAwsCredentials(
                  integration,
                )
                client = new RDSClient({
                  region,
                  credentials,
                })

                const rdsInput: DescribeDBInstancesCommandInput = {
                  Marker: undefined,
                }

                do {
                  try {
                    const dbInstanceCmd = new DescribeDBInstancesCommand(
                      rdsInput,
                    )
                    const response = await client.send(dbInstanceCmd)
                    const dbInstances = response.DBInstances

                    for (const dbInstance of dbInstances) {
                      const snapshotRds = await this.getRdsSnapshot(
                        client,
                        dbInstance.DBInstanceIdentifier,
                      )

                      const matchProxy = dbProxy.filter(
                        (proxy) =>
                          proxy.rdsArn === dbInstance.DBInstanceIdentifier,
                      )

                      dbInstance['Proxy'] = matchProxy
                      dbInstance['Snapshot'] = snapshotRds.length
                    }

                    const dataOperations = dbInstances.map((rdsDetail) => {
                      const serviceId = `${ReportServiceType.RDS}/${rdsDetail.DBInstanceIdentifier}`

                      return {
                        service: ReportServiceType.RDS,
                        regionId: region,
                        specific_attributes: rdsDetail as Prisma.JsonValue,
                        integrationId: integration.id,
                        orgId,
                        serviceId: serviceId,
                      }
                    })

                    allBatchOperations.push(
                      this.prisma.awsServicesReport.createMany({
                        data: dataOperations,
                        skipDuplicates: true,
                      }),
                    )

                    rdsInput.Marker = response.Marker
                  } catch (e) {
                    break
                  }
                } while (rdsInput.Marker)
              } catch (e) {
                this.logger.error({
                  message: `❌ RDS - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }

              if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                this.logger.log({
                  message: `✅ RDS - integration: ${integration.id} - region: ${region}`,
                })
              }
            }),
          )
        }),
      )
      await this.prisma.connectMasterDB().$transaction(allBatchOperations)

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getElasticIP(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.ElasticIP,
        },
      })
      // Parallel execution for each AWS integration
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new EC2Client({
                  region,
                  credentials,
                })

                const command = new DescribeAddressesCommand({})
                const describeAddressResult = await client.send(command)
                const addressResults = describeAddressResult.Addresses

                const addressDetail = await Promise.all(
                  addressResults.map(async (address) => {
                    if (!address.NetworkInterfaceId)
                      return { ...address, networkInterfaces: [] }

                    const niParams: DescribeNetworkInterfacesRequest = {
                      NetworkInterfaceIds: [address.NetworkInterfaceId],
                      NextToken: undefined,
                    }
                    const networkInterfaces = []

                    do {
                      try {
                        const niCommand = new DescribeNetworkInterfacesCommand(
                          niParams,
                        )
                        const niResponse = await client.send(niCommand)
                        networkInterfaces.push(...niResponse.NetworkInterfaces)
                        niParams.NextToken = niResponse.NextToken
                      } catch (e) {
                        break
                      }
                    } while (niParams.NextToken)

                    return { ...address, networkInterfaces }
                  }),
                )

                const batchOperations = addressDetail.map((address) => {
                  const serviceId = `${ReportServiceType.ElasticIP}/${address.AllocationId}`
                  const where: Prisma.AwsServicesReportWhereUniqueInput = {
                    serviceId_integrationId_orgId: {
                      serviceId,
                      integrationId: integration.id,
                      orgId,
                    },
                  }
                  const record = {
                    service: ReportServiceType.ElasticIP,
                    regionId: region,
                    specific_attributes: address as unknown as Prisma.JsonValue,
                    integrationId: integration.id,
                    orgId,
                    serviceId,
                  }
                  return this.prisma.awsServicesReport.upsert({
                    where,
                    update: { specific_attributes: record.specific_attributes },
                    create: record,
                  })
                })

                await this.prisma
                  .connectMasterDB()
                  .$transaction(batchOperations)
              } catch (e) {
                this.logger.error({
                  message: `❌ ElasticIP - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
              if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                this.logger.log({
                  message: `✅ ElasticIP - integration: ${integration.id} - region: ${region}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeS3Reports(
    buckets: Bucket[],
    client: S3Client,
    integration: Integration,
    orgId: number,
    regionConfig: string,
  ) {
    const batchOperations = []
    const credentials: AwsCredentialsInterface =
      await this.cloudAuthAwsService.getAwsCredentials(integration)

    await Promise.all(
      buckets.map(async (bucket) => {
        const specificBucketLocationRes = await client.send(
          new GetBucketLocationCommand({ Bucket: bucket.Name }),
        )
        const bucketRegion =
          specificBucketLocationRes.LocationConstraint || regionConfig
        const specificBucketClient = new S3Client({
          region: bucketRegion,
          credentials,
        })

        const tagRes = await specificBucketClient
          .send(new GetBucketTaggingCommand({ Bucket: bucket.Name }))
          .catch((e) => {
            return {}
          })

        const tagSet = isEmpty(tagRes)
          ? []
          : (tagRes as GetBucketTaggingCommandOutput).TagSet || []

        const detailBucket = {
          ...bucket,
          Region: bucketRegion,
          Tag: tagSet,
        }
        const serviceId = `${ReportServiceType.S3}/${bucket.Name}`
        const where: Prisma.AwsServicesReportWhereUniqueInput = {
          serviceId_integrationId_orgId: {
            serviceId: serviceId,
            integrationId: integration.id,
            orgId,
          },
        }
        const record = {
          service: ReportServiceType.S3,
          regionId: bucketRegion,
          specific_attributes: detailBucket as unknown as Prisma.JsonValue,
          integrationId: integration.id,
          orgId,
          serviceId: serviceId,
        }
        batchOperations.push(
          this.prisma.awsServicesReport.upsert({
            where,
            update: {
              specific_attributes: record.specific_attributes,
            },
            create: record,
          }),
        )
      }),
    )

    return batchOperations
  }

  async getS3Instances(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = Object.values(AwsRegionsEnumV2)
      const deleteQuery = this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.S3,
        },
      })
      const allBatchOperations = [deleteQuery]

      // Parallel execution for each AWS integration
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new S3Client({
                  region,
                  credentials,
                })

                const command = new ListBucketsCommand({})
                const bucketsResponse = await client.send(command)
                const buckets = bucketsResponse.Buckets

                if (buckets.length) {
                  const upsertQuery = await this.storeS3Reports(
                    buckets,
                    client,
                    integration,
                    orgId,
                    region,
                  )
                  allBatchOperations.push(...upsertQuery)
                }
                if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                  this.logger.log({
                    message: `✅ S3 - integration: ${integration.id} - region: ${region}`,
                  })
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ S3 - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )
      if (allBatchOperations.length > 1) {
        await this.prisma.connectMasterDB().$transaction(allBatchOperations)
      }

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeRoute53Reports(
    hostedZone: HostedZone[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = hostedZone.map((hostedZone) => {
      const serviceId = `${ReportServiceType.Route53}/${hostedZone.Id}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.Route53,
        regionId: region,
        specific_attributes: hostedZone as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }

      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getRoute53Reports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)

      const regions = await this.getEC2Regions(orgId)

      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.Route53,
        },
      })
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new Route53Client({
                  region,
                  credentials,
                })

                const input: ListHostedZonesCommandInput = {
                  Marker: undefined,
                }

                do {
                  const command = new ListHostedZonesCommand(input)
                  const hostedZonesResponse = await client.send(command)
                  const hostedZones = hostedZonesResponse.HostedZones

                  await this.storeRoute53Reports(
                    hostedZones,
                    integration,
                    orgId,
                    region,
                  )

                  input.Marker = hostedZonesResponse.Marker
                } while (input.Marker)

                this.logger.log({
                  message: `✅ Route 53 - integration: ${integration.id} - region: ${region}`,
                })
              } catch (e) {
                this.logger.error({
                  message: `❌ Route 53 - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getRouteTableWithFilter(
    client: EC2Client,
    filters?: Filter[],
  ): Promise<RouteTable[]> {
    const params: DescribeRouteTablesCommandInput = {
      Filters: filters,
      NextToken: undefined,
    }
    const result: RouteTable[] = []
    do {
      const routeTableCommand = new DescribeRouteTablesCommand(params)

      const routeTableResponse = await client.send(routeTableCommand)
      result.push(...routeTableResponse.RouteTables)
      params.NextToken = routeTableResponse.NextToken
    } while (params.NextToken)

    return result
  }

  async getNetworkAclWithFilter(
    client: EC2Client,
    filters?: Filter[],
  ): Promise<NetworkAcl[]> {
    const params: DescribeRouteTablesCommandInput = {
      Filters: filters,
      NextToken: undefined,
    }
    const result: NetworkAcl[] = []
    do {
      const networkAclCommand = new DescribeNetworkAclsCommand(params)
      const networkAclResponse = await client.send(networkAclCommand)
      result.push(...networkAclResponse.NetworkAcls)
      params.NextToken = networkAclResponse.NextToken
    } while (params.NextToken)

    return result
  }

  async storeVPCReports(
    allDetailVpcs: VpcDetail[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = allDetailVpcs.map((vpc) => {
      const serviceId = `${ReportServiceType.VPC}/${vpc.VpcId}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.VPC,
        regionId: region,
        specific_attributes: vpc as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getVPCReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.VPC,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new EC2Client({
                  region,
                  credentials,
                })

                const allVpcs: Vpc[] = []
                let nextToken: string | undefined = undefined

                do {
                  const input: DescribeVpcsCommandInput = {
                    NextToken: nextToken,
                  }
                  const vpcCommand = new DescribeVpcsCommand(input)
                  const vpcResponse = await client.send(vpcCommand)

                  if (vpcResponse.Vpcs?.length) {
                    allVpcs.push(...vpcResponse.Vpcs)
                  }

                  nextToken = vpcResponse.NextToken
                } while (nextToken)

                if (!allVpcs.length) {
                  return
                }

                const allDetailVpcs = await Promise.all(
                  allVpcs.map(async (vpc) => {
                    const filters = [
                      {
                        Name: 'vpc-id',
                        Values: [vpc.VpcId],
                      },
                    ]

                    const [NetworkAcl, RouteTable] = await Promise.all([
                      this.getNetworkAclWithFilter(client, filters),
                      this.getRouteTableWithFilter(client, filters),
                    ])

                    return {
                      ...vpc,
                      NetworkAcl,
                      RouteTable,
                    }
                  }),
                )

                await this.storeVPCReports(
                  allDetailVpcs,
                  integration,
                  orgId,
                  region,
                )
                if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                  this.logger.log({
                    message: `✅ VPC - integration: ${integration.id} - region: ${region}`,
                  })
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ VPC - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeSubnetReports(
    allDetailSubnets: SubnetDetail[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = allDetailSubnets.map((subnet) => {
      const serviceId = `${ReportServiceType.Subnet}/${subnet.SubnetId}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.Subnet,
        regionId: region,
        specific_attributes: subnet as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getSubnetReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.Subnet,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new EC2Client({
                  region,
                  credentials,
                })

                const allSubnets: Subnet[] = []
                let nextToken: string | undefined = undefined

                do {
                  const subnetInput: DescribeSubnetsCommandInput = {
                    NextToken: nextToken,
                  }
                  const subnetCommand = new DescribeSubnetsCommand(subnetInput)
                  const subnetResponse = await client.send(subnetCommand)

                  if (subnetResponse.Subnets?.length) {
                    allSubnets.push(...subnetResponse.Subnets)
                  }

                  nextToken = subnetResponse.NextToken
                } while (nextToken)

                if (!allSubnets.length) {
                  return
                }

                const allDetailSubnets = await Promise.all(
                  allSubnets.map(async (subnet) => {
                    const filters = [
                      {
                        Name: 'association.subnet-id',
                        Values: [subnet.SubnetId],
                      },
                    ]

                    const [NetworkAcl, RouteTable] = await Promise.all([
                      this.getNetworkAclWithFilter(client, filters),
                      this.getRouteTableWithFilter(client, filters),
                    ])

                    return {
                      ...subnet,
                      NetworkAcl,
                      RouteTable,
                    }
                  }),
                )

                await this.storeSubnetReports(
                  allDetailSubnets,
                  integration,
                  orgId,
                  region,
                )

                this.logger.log({
                  message: `✅ Subnet - integration: ${integration.id} - region: ${region}`,
                })
              } catch (e) {
                this.logger.error({
                  message: `❌ Subnet - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getBackupReports(
    orgId: number,
    period?: DateRange,
    isGet30Days?: boolean,
  ): Promise<string> {
    const now = moment.utc()
    if (!period || isGet30Days) {
      period = {
        from: now
          .clone()
          .subtract(isGet30Days ? 30 : 5, 'days')
          .toDate(),
        to: now.toDate(),
      }
    }

    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_COMMON_SERVICES_REGIONS

      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.Backup,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) =>
          Promise.all(
            regions.map(async (region) => {
              try {
                const credentials =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)

                const ec2Client = new EC2Client({ region, credentials })
                const dlmClient = new DLMClient({ region, credentials })

                const dlmPolicyMap = await this.fetchDlmPolicyScheduleMap(
                  dlmClient,
                )
                const { Reservations = [] } = await ec2Client.send(
                  new DescribeInstancesCommand({}),
                )

                const batchOperations: any[] = []

                for (const reservation of Reservations) {
                  for (const instance of reservation.Instances ?? []) {
                    const instanceId = instance.InstanceId
                    const tags = instance.Tags || []

                    const serviceId = `${ReportServiceType.Backup}/${instanceId}`
                    const where: Prisma.AwsServicesReportWhereUniqueInput = {
                      serviceId_integrationId_orgId: {
                        serviceId,
                        integrationId: integration.id,
                        orgId,
                      },
                    }

                    const instanceName =
                      tags.find((t) => t.Key === 'Name')?.Value || ''
                    const privateIpAddress = instance.PrivateIpAddress
                    const backUpTag = tags.find(
                      (t) => t.Key === 'Backup',
                    )?.Value
                    const env =
                      tags.find((t) => /env/i.test(t.Key))?.Value || ''
                    const backUpStatus =
                      backUpTag && backUpTag !== 'Ignore' ? 'Yes' : 'No'

                    const volumeIds = this.getInstanceVolumeIds(instance)
                    const volumes = []

                    let totalSizeOfDisk = 0
                    let volBackedUp = 0
                    let untaggedVols = 0
                    let totalSnapshotCount = 0
                    const allSources = new Set()
                    let hourly = false,
                      daily = false,
                      weekly = false,
                      monthly = false

                    for (const volId of volumeIds) {
                      const { Volumes: [volInfo] = [] } = await ec2Client.send(
                        new DescribeVolumesCommand({ VolumeIds: [volId] }),
                      )

                      totalSizeOfDisk += volInfo?.Size || 0

                      if (!volInfo?.Tags?.length) {
                        untaggedVols++
                      }

                      const snapshots = await this.getSnapshots(
                        ec2Client,
                        volId,
                      )
                      totalSnapshotCount += snapshots.length

                      if (snapshots.length) {
                        volBackedUp++
                        const [sourcesArray, d, w, m, h] =
                          this.detectBackupTypeFromSnapshots(
                            snapshots,
                            dlmPolicyMap,
                          )

                        if (Array.isArray(sourcesArray)) {
                          sourcesArray.forEach((src) => allSources.add(src))
                        }

                        daily ||= Boolean(d)
                        weekly ||= Boolean(w)
                        monthly ||= Boolean(m)
                        hourly ||= Boolean(h)
                      }

                      volumes.push({
                        ...volInfo,
                        snapshots,
                        snapshotCount: snapshots.length,
                      })
                    }

                    const imageData = await ec2Client.send(
                      new DescribeImagesCommand({ Owners: ['self'] }),
                    )
                    const amiCount =
                      imageData.Images?.filter(
                        (img) =>
                          img.Description?.includes(instanceId) ||
                          img.Name?.includes(instanceId),
                      ).length || 0

                    const backUpType =
                      volBackedUp && amiCount
                        ? 'Volume/AMI'
                        : volBackedUp
                        ? 'Volume'
                        : amiCount
                        ? 'AMI'
                        : ''

                    const specificAttributes = {
                      instanceId,
                      instanceName,
                      env,
                      privateIpAddress,
                      volumeCount: volumeIds.length,
                      volBackedUp,
                      volumes,
                      totalSnapshotCount,
                      untaggedVols,
                      totalSizeOfDisk,
                      backUpType,
                      backUpStatus,
                      amiCount,
                      backUpName: Array.from(allSources).sort().join(', '),
                      hourly,
                      daily,
                      weekly,
                      monthly,
                    }

                    const record = {
                      service: ReportServiceType.Backup,
                      regionId: region,
                      specific_attributes:
                        specificAttributes as Prisma.JsonValue,
                      integrationId: integration.id,
                      orgId,
                      serviceId,
                    }

                    batchOperations.push(
                      this.prisma.awsServicesReport.upsert({
                        where,
                        update: {
                          specific_attributes: record.specific_attributes,
                        },
                        create: record,
                      }),
                    )
                  }
                }

                await this.prisma
                  .connectMasterDB()
                  .$transaction(batchOperations)

                this.logger.log({
                  message: `✅ Backup - integration: ${integration.id} - region: ${region}`,
                })
              } catch (e) {
                this.logger.error({
                  message: `❌ Backup - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code ?? ''} - ${e?.message ?? e}`,
                })
              }
            }),
          ),
        ),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  parseCSVSchedule(cronExpr) {
    if (!cronExpr) {
      return {}
    }

    const expr = cronExpr.toLowerCase()
    const schedule = {
      hourly: false,
      daily: false,
      weekly: false,
      monthly: false,
    }

    if (expr.includes('cron')) {
      if (/\bmon|tue|wed|thu|fri|sat|sun\b/.test(expr)) {
        schedule.weekly = true
      } else if (/\d{1,2} \d{1,2} \? \* \*/.test(expr)) {
        schedule.daily = true
      } else if (/\b1w\b|\? \* \d/.test(expr)) {
        schedule.monthly = true
      } else if (/0\/\d+/.test(expr)) {
        schedule.hourly = true
      }
    }

    return schedule
  }

  async fetchDlmPolicyScheduleMap(dlmClient) {
    const policyScheduleMap = {}

    try {
      const getPoliciesCommand = new GetLifecyclePoliciesCommand({
        State: 'ENABLED',
      })
      const { Policies } = await dlmClient.send(getPoliciesCommand)

      for (const policy of Policies || []) {
        const policyId = policy.PolicyId
        const getPolicyCommand = new GetLifecyclePolicyCommand({
          PolicyId: policyId,
        })
        const detail = await dlmClient.send(getPolicyCommand)
        const schedules = detail.Policy?.PolicyDetails?.Schedules || []

        for (const sched of schedules) {
          const createRule = sched.CreateRule || {}
          const cronExpr = createRule.CronExpression || ''
          const interval = createRule.Interval || 0
          const unit = (createRule.IntervalUnit || '').toLowerCase()

          const base = {
            hourly: interval === 12 || (interval === 1 && unit === 'hours'),
            daily: interval === 24 && unit === 'hours',
            weekly: false,
            monthly: false,
          }

          if (cronExpr) {
            const cronDetected = this.parseCSVSchedule(cronExpr)
            Object.keys(base).forEach((k) => {
              base[k] = base[k] || cronDetected[k] || false
            })
          }

          policyScheduleMap[policyId] = base
        }
      }
    } catch (error) {
      console.error('Error fetching DLM policies:', error)
    }

    return policyScheduleMap
  }

  async getSnapshots(ec2Client, volumeId) {
    try {
      const command = new DescribeSnapshotsCommand({
        Filters: [
          { Name: 'volume-id', Values: [volumeId] },
          { Name: 'status', Values: ['completed'] },
        ],
        OwnerIds: ['self'],
      })

      const response = await ec2Client.send(command)
      return response.Snapshots || []
    } catch (error) {
      console.error(`Error getting snapshots for volume ${volumeId}:`, error)
      return []
    }
  }

  detectBackupTypeFromSnapshots(snapshots, dlmPolicyMap) {
    const sources = new Set()
    let daily = false,
      weekly = false,
      monthly = false,
      hourly = false

    for (const snap of snapshots) {
      const tags = snap.Tags || []
      let dlmPolicyId = null

      for (const tag of tags) {
        const key = (tag.Key || '').toLowerCase()
        const val = (tag.Value || '').toLowerCase()

        if (key.includes('aws:backup:source-resource')) {
          sources.add('Backup Job')
        } else if (key.includes('createdby') && val === 'manual') {
          sources.add('Manual')
        } else if (key.includes('dlm:lifecycle-policy-id')) {
          sources.add('DLM')
          dlmPolicyId = val
        }
      }

      if (dlmPolicyId && dlmPolicyMap[dlmPolicyId]) {
        const schedule = dlmPolicyMap[dlmPolicyId]
        daily = daily || !!schedule.daily
        weekly = weekly || !!schedule.weekly
        monthly = monthly || !!schedule.monthly
        hourly = hourly || !!schedule.hourly
      }
    }

    if (sources.size === 0) {
      sources.add('Manual')
    }

    // Make sure we're explicitly returning an array of strings and booleans
    return [Array.from(sources).sort(), daily, weekly, monthly, hourly]
  }

  getInstanceVolumeIds(instance) {
    return (instance.BlockDeviceMappings || [])
      .filter((bdm) => bdm.Ebs)
      .map((bdm) => bdm.Ebs.VolumeId)
  }

  async getAmiCount(ec2Client, instanceId) {
    try {
      const command = new DescribeImagesCommand({ Owners: ['self'] })
      const { Images } = await ec2Client.send(command)
      let amiCount = 0

      for (const image of Images || []) {
        const desc = image.Description || ''
        const name = image.Name || ''

        if (desc.includes(instanceId) || name.includes(instanceId)) {
          amiCount++
        }
      }

      return amiCount
    } catch (error) {
      console.error(
        `Error getting AMI count for instance ${instanceId}:`,
        error,
      )
      return 0
    }
  }

  async listAliasesWithFilter(
    client: KMSClient,
    keyId: string,
  ): Promise<AliasListEntry[]> {
    const input: ListAliasesRequest = {
      KeyId: keyId,
      Marker: undefined,
    }
    const result: AliasListEntry[] = []
    do {
      const command = new ListAliasesCommand(input)
      const response = await client.send(command)
      result.push(...response.Aliases)
      input.Marker = response.NextMarker
    } while (input.Marker)

    return result
  }

  async storeLoadBalancerReport(
    elbs: LoadBalancerReport[],
    region: string,
    integration: Integration,
    orgId: number,
  ) {
    const batchOperations = elbs.map((elb) => {
      const serviceId = `${ReportServiceType.LoadBalancer}/${elb.LoadBalancerArn}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.LoadBalancer,
        regionId: region,
        specific_attributes: elb as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })

    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getListenerForLoadBalancer(
    loadBalancerArn: string,
    client: ElasticLoadBalancingV2Client,
  ) {
    try {
      const listenerCommand = new DescribeListenersCommand({
        LoadBalancerArn: loadBalancerArn,
      })
      const listenerResponse = await client.send(listenerCommand)
      const listeners = listenerResponse.Listeners

      for (const _listener of listeners) {
        const listener = _listener as ElbListenerReport
        const listenerArn = listener.ListenerArn

        const { Rules } = (await this.getRulesByListener(
          listenerArn,
          client,
        )) || { Rules: [] }
        listener.Rules = Rules
      }

      return listeners
    } catch (e) {
      this.logger.error({
        message: 'Failed to get Listener from AWS',
        error: e,
      })
    }
  }

  async getRulesByListener(
    listenerArn: string,
    client: ElasticLoadBalancingV2Client,
  ) {
    try {
      const ruleCommand = new DescribeRulesCommand({
        ListenerArn: listenerArn,
      })
      const ruleResponse = await client
        .send(ruleCommand)
        .catch(() => null as DescribeRulesCommandOutput)

      return ruleResponse
    } catch (e) {
      this.logger.error({
        message: 'Failed to get Rules from AWS',
        error: e,
      })
    }
  }

  async getTargetGroupsByLoadBalancer(
    loadBalancerArn: string,
    client: ElasticLoadBalancingV2Client,
  ) {
    try {
      const targetGroupCommand = new DescribeTargetGroupsCommand({
        LoadBalancerArn: loadBalancerArn,
      })
      const targetGroupResponse = await client.send(targetGroupCommand)

      const targetGroups = targetGroupResponse.TargetGroups

      for (const _targetGroup of targetGroups) {
        const targetGroup = _targetGroup as ElbTargetGroupReport

        const { TargetHealthDescriptions } =
          (await this.getTargetHealthByTargetGroup(
            targetGroup.TargetGroupArn,
            client,
          )) || { TargetHealthDescriptions: [] }

        targetGroup.TargetHealthDescriptions = TargetHealthDescriptions
      }
      return targetGroups
    } catch (e) {
      this.logger.error({
        message: 'Failed to get Target Groups from AWS',
        error: e,
      })
    }
  }

  async getTargetHealthByTargetGroup(
    targetGroupArn: string,
    client: ElasticLoadBalancingV2Client,
  ) {
    try {
      const targetHealthCommand = new DescribeTargetHealthCommand({
        TargetGroupArn: targetGroupArn,
      })
      const targetHealthResponse = await client.send(targetHealthCommand)

      return targetHealthResponse
    } catch (e) {
      this.logger.error({
        message: 'Failed to get Target Health from AWS',
        error: e,
      })
    }
  }

  async getLoadBalancerReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)

      const regions = await this.getEC2Regions(orgId)
      const res = []

      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.LoadBalancer,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)

                const client = new ElasticLoadBalancingV2Client({
                  region,
                  credentials,
                })

                const elbInput: DescribeLoadBalancersCommandInput = {
                  Marker: undefined,
                }
                const allLoadBalancers: LoadBalancerReport[] = []

                do {
                  const elbCommand = new DescribeLoadBalancersCommand(elbInput)
                  const elbResponse = await client.send(elbCommand)
                  const { LoadBalancers } = elbResponse

                  const elbs = await Promise.all(
                    LoadBalancers.map(async (_elb) => {
                      const elb = _elb as LoadBalancerReport

                      const [listenerResult, targetGroupResult] =
                        await Promise.allSettled([
                          this.getListenerForLoadBalancer(
                            elb.LoadBalancerArn,
                            client,
                          ),
                          this.getTargetGroupsByLoadBalancer(
                            elb.LoadBalancerArn,
                            client,
                          ),
                        ])

                      elb.Listeners =
                        listenerResult.status === 'fulfilled'
                          ? listenerResult.value
                          : []
                      elb.TargetGroups =
                        targetGroupResult.status === 'fulfilled'
                          ? targetGroupResult.value
                          : []
                      return elb
                    }),
                  )

                  allLoadBalancers.push(...elbs)
                  res.push(...elbs)
                  elbInput.Marker = elbResponse.NextMarker
                } while (elbInput.Marker)

                if (allLoadBalancers.length > 0) {
                  await this.storeLoadBalancerReport(
                    allLoadBalancers,
                    region,
                    integration,
                    orgId,
                  )
                }
                if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                  this.logger.log({
                    message: `✅ Load Balancer - integration: ${integration.id} - region: ${region}`,
                  })
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ Load Balancer - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return res
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeEventBridgeReports(
    eventBridgeData: EventBridgeReport[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = eventBridgeData.map((rule) => {
      const serviceId = `${ReportServiceType.EventBridge}/${rule.Arn}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.EventBridge,
        regionId: region,
        specific_attributes: rule as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getEventBridgeRulesReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_COMMON_SERVICES_REGIONS
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.EventBridge,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)

                const client = new EventBridgeClient({
                  region,
                  credentials,
                })

                const rulesInput: ListRulesCommandInput = {
                  NextToken: undefined,
                }
                const allRules: Rule[] = []

                do {
                  const listRulesCommand = new ListRulesCommand(rulesInput)
                  const rulesResponse = await client.send(listRulesCommand)
                  if (rulesResponse.Rules) {
                    allRules.push(...rulesResponse.Rules)
                  }
                  rulesInput.NextToken = rulesResponse.NextToken
                } while (rulesInput.NextToken)

                if (allRules.length === 0) return

                const detailedRules = await Promise.all(
                  allRules.map(async (rule) => {
                    const targetList: Target[] = []
                    const targetInput: ListTargetsByRuleCommandInput = {
                      Rule: rule.Name,
                      NextToken: undefined,
                    }

                    do {
                      const listTargetsCommand = new ListTargetsByRuleCommand(
                        targetInput,
                      )
                      const targetResponse = await client
                        .send(listTargetsCommand)
                        .catch(() => ({
                          Targets: [],
                          NextToken: undefined,
                        }))

                      if (targetResponse.Targets) {
                        targetList.push(...targetResponse.Targets)
                      }
                      targetInput.NextToken = targetResponse.NextToken
                    } while (targetInput.NextToken)

                    return {
                      ...rule,
                      Target: targetList,
                    }
                  }),
                )

                await this.storeEventBridgeReports(
                  detailedRules,
                  integration,
                  orgId,
                  region,
                )

                this.logger.log({
                  message: `✅ EventBridge Rules - integration: ${integration.id} - region: ${region}`,
                })
              } catch (e) {
                this.logger.error({
                  message: `❌ EventBridge Rules - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeKMSReports(
    kmsDetail: KMSReport[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = kmsDetail.map((kms) => {
      const serviceId = `${ReportServiceType.KMS}/${kms.KeyId}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.KMS,
        regionId: region,
        specific_attributes: kms as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getKMSReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_COMMON_SERVICES_REGIONS

      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.KMS,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)

                const client = new KMSClient({
                  region,
                  credentials,
                })

                const kmsInput: ListKeysCommandInput = {
                  Marker: undefined,
                }
                const allKmsKeys: KeyListEntry[] = []

                do {
                  const kmsKeysCommand = new ListKeysCommand(kmsInput)
                  const kmsKeyResponse = await client.send(kmsKeysCommand)
                  if (kmsKeyResponse.Keys) {
                    allKmsKeys.push(...kmsKeyResponse.Keys)
                  }
                  kmsInput.Marker = kmsKeyResponse.NextMarker
                } while (kmsInput.Marker)

                if (allKmsKeys.length === 0) return

                const kmsDetail = await Promise.all(
                  allKmsKeys.map(async (kmsKey) => {
                    const keyMetadataPromise = client.send(
                      new DescribeKeyCommand({ KeyId: kmsKey.KeyId }),
                    )

                    const [keyMetadataResponse, aliasList] = await Promise.all([
                      keyMetadataPromise,
                      this.listAliasesWithFilter(client, kmsKey.KeyId),
                    ])

                    return {
                      ...kmsKey,
                      KeyMetadata: keyMetadataResponse.KeyMetadata,
                      AliasList: aliasList,
                    }
                  }),
                )

                await this.storeKMSReports(
                  kmsDetail,
                  integration,
                  orgId,
                  region,
                )
                if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                  this.logger.log({
                    message: `✅ KMS - integration: ${integration.id} - region: ${region}`,
                  })
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ KMS - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getRestApiGateWayReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_APIGATEWAY_REGIONS
      const res: Prisma.AwsServicesReportCreateManyInput[] = []
      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new APIGatewayClient({
                  region,
                  credentials,
                })
                const apiInput: GetRestApisRequest = {
                  position: undefined,
                }
                do {
                  const restApiCommand = new GetRestApisCommand(apiInput)
                  const restApiResponse = await client.send(restApiCommand)
                  if (restApiResponse.items.length) {
                    const transformedData: Prisma.AwsServicesReportCreateManyInput[] =
                      restApiResponse.items.map((item) => {
                        return {
                          regionId: region,
                          integrationId: integration.id,
                          orgId: orgId,
                          service: ReportServiceType.RestApiGateway,
                          serviceId: `${ReportServiceType.RestApiGateway}/${item.id}`,
                          specific_attributes: {
                            Name: item.name,
                            ApiId: item.id,
                            Description: item.description,
                            Protocol: 'Rest',
                            CreatedDate: item.createdDate,
                            Tags: item.tags,
                          } as unknown as Prisma.JsonValue,
                        }
                      })
                    res.push(...transformedData)
                  }
                  apiInput.position = restApiResponse.position
                } while (apiInput.position)
              } catch (e) {
                this.logger.error({
                  message: `❌ API Gateway - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )
      const deleteQuery = this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.RestApiGateway,
        },
      })
      const createQueries = this.prisma.awsServicesReport.createMany({
        data: res,
      })
      await this.prisma
        .connectMasterDB()
        .$transaction([deleteQuery, createQueries])
    } catch (e) {
      this.logger.error(e)
    }
  }

  async getHttpWebhookApiReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_APIGATEWAY_REGIONS
      const res: Prisma.AwsServicesReportCreateManyInput[] = []

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new ApiGatewayV2Client({
                  region,
                  credentials,
                })

                const apiInput: GetApisRequest = {
                  NextToken: undefined,
                }

                do {
                  const restApiCommand = new GetApisCommand(apiInput)
                  const restApiResponse = await client.send(restApiCommand)
                  if (restApiResponse.Items) {
                    const transformedData: Prisma.AwsServicesReportCreateManyInput[] =
                      restApiResponse.Items.map((item) => {
                        return {
                          regionId: region,
                          integrationId: integration.id,
                          orgId: orgId,
                          service: ReportServiceType.HttpWebhookApiGateway,
                          serviceId: `${ReportServiceType.HttpWebhookApiGateway}/${item.ApiId}`,
                          specific_attributes: {
                            Name: item.Name,
                            ApiId: item.ApiId,
                            Protocol: 'Http',
                            CreatedDate: item.CreatedDate,
                            Tags: item.Tags,
                          } as unknown as Prisma.JsonValue,
                        }
                      })
                    res.push(...transformedData)
                  }
                  apiInput.NextToken = restApiResponse.NextToken
                } while (apiInput.NextToken)
              } catch (e) {
                this.logger.error({
                  message: `❌ API Gateway - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      const deleteQuery = this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.HttpWebhookApiGateway,
        },
      })
      const createQueries = this.prisma.awsServicesReport.createMany({
        data: res,
      })
      await this.prisma
        .connectMasterDB()
        .$transaction([deleteQuery, createQueries])
    } catch (e) {
      this.logger.error(e)
    }
  }

  async storeSecretManagerReports(
    allSecrets: SecretListEntry[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = allSecrets.map((secret) => {
      const serviceId = `${ReportServiceType.SecretManager}/${secret.ARN}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.SecretManager,
        regionId: region,
        specific_attributes: secret as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getSecretManagerReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_COMMON_SERVICES_REGIONS

      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.SecretManager,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new SecretsManagerClient({
                  region,
                  credentials,
                })

                const listSecretInput = {
                  NextToken: undefined,
                }
                const allSecrets: SecretListEntry[] = []

                do {
                  const listSecretsCommand = new ListSecretsCommand(
                    listSecretInput,
                  )
                  const listSecretResponse = await client.send(
                    listSecretsCommand,
                  )
                  if (listSecretResponse.SecretList) {
                    allSecrets.push(...listSecretResponse.SecretList)
                  }
                  listSecretInput.NextToken = listSecretResponse.NextToken
                } while (listSecretInput.NextToken)

                if (allSecrets.length > 0) {
                  await this.storeSecretManagerReports(
                    allSecrets,
                    integration,
                    orgId,
                    region,
                  )
                  if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                    this.logger.log({
                      message: `✅ Secrets Manager - integration: ${integration.id} - region: ${region}`,
                    })
                  }
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ Secrets Manager - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async storeVolumeReports(
    volumes: Volume[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = volumes.map((api) => {
      const serviceId = `${ReportServiceType.Volume}/${api.VolumeId}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.Volume,
        regionId: region,
        specific_attributes: api as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getVolumeReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = await this.getEC2Regions(orgId)
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.Volume,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)

                const client = new EC2Client({
                  region,
                  credentials,
                })

                const volumeInput: DescribeVolumesCommandInput = {
                  NextToken: undefined,
                }
                const allVolumes: Volume[] = []

                do {
                  const volumeCommand = new DescribeVolumesCommand(volumeInput)
                  const volumeResponse = await client
                    .send(volumeCommand)
                    .catch(() => ({
                      Volumes: [],
                      NextToken: undefined,
                    }))

                  if (volumeResponse.Volumes) {
                    allVolumes.push(...volumeResponse.Volumes)
                  }

                  volumeInput.NextToken = volumeResponse.NextToken
                } while (volumeInput.NextToken)

                if (allVolumes.length > 0) {
                  await this.storeVolumeReports(
                    allVolumes,
                    integration,
                    orgId,
                    region,
                  )
                }

                this.logger.log({
                  message: `✅ Volume - integration: ${integration.id} - region: ${region}`,
                })
              } catch (e) {
                this.logger.error({
                  message: `❌ Volume - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }

  async getInformationLambdaFunction(
    client: LambdaClient,
    functionName: string,
  ) {
    const getFunctionInput: GetFunctionCommandInput = {
      FunctionName: functionName,
    }
    const getFunctionCommand = new GetFunctionCommand(getFunctionInput)
    const functionConfigRespone = await client.send(getFunctionCommand)
    delete functionConfigRespone.$metadata
    return functionConfigRespone
  }

  async getEventFunctionMapping(
    client: LambdaClient,
    functionName: string,
  ): Promise<EventSourceMappingConfiguration[]> {
    const eventSourceMappingInput: ListEventSourceMappingsCommandInput = {
      FunctionName: functionName,
      Marker: undefined,
    }

    const eventSourceMapping = []
    do {
      const eventSourceMappingResponse = await client.send(
        new ListEventSourceMappingsCommand(eventSourceMappingInput),
      )
      eventSourceMapping.push(...eventSourceMappingResponse.EventSourceMappings)
      eventSourceMappingInput.Marker = eventSourceMappingResponse.NextMarker
    } while (eventSourceMappingInput.Marker)
    return eventSourceMapping
  }

  async storeLambdaReports(
    lambdaReports: LambdaReport[],
    integration: Integration,
    orgId: number,
    region: string,
  ) {
    const batchOperations = lambdaReports.map((lambda) => {
      const serviceId = `${ReportServiceType.Lambda}/${lambda.FunctionArn}`
      const where: Prisma.AwsServicesReportWhereUniqueInput = {
        serviceId_integrationId_orgId: {
          serviceId: serviceId,
          integrationId: integration.id,
          orgId,
        },
      }
      const record = {
        service: ReportServiceType.Lambda,
        regionId: region,
        specific_attributes: lambda as unknown as Prisma.JsonValue,
        integrationId: integration.id,
        orgId,
        serviceId: serviceId,
      }
      return this.prisma.awsServicesReport.upsert({
        where,
        update: {
          specific_attributes: record.specific_attributes,
        },
        create: record,
      })
    })
    await this.prisma.connectMasterDB().$transaction(batchOperations)
  }

  async getLambdaReports(orgId: number) {
    try {
      const awsIntegrations = await this.findAWSIntegrations(orgId)
      const regions = AWS_COMMON_SERVICES_REGIONS
      await this.prisma.awsServicesReport.deleteMany({
        where: {
          orgId,
          service: ReportServiceType.Lambda,
        },
      })

      await Promise.all(
        awsIntegrations.map(async (integration) => {
          await Promise.all(
            regions.map(async (region) => {
              try {
                const credentials: AwsCredentialsInterface =
                  await this.cloudAuthAwsService.getAwsCredentials(integration)
                const client = new LambdaClient({
                  region,
                  credentials,
                })

                const listFunctionInput: ListFunctionsCommandInput = {
                  Marker: undefined,
                }
                const allLambda = []

                do {
                  const listFunctionCommand = new ListFunctionsCommand(
                    listFunctionInput,
                  )
                  const response = await client.send(listFunctionCommand)
                  if (response.Functions) {
                    allLambda.push(...response.Functions)
                  }
                  listFunctionInput.Marker = response.NextMarker
                } while (listFunctionInput.Marker)

                if (allLambda.length === 0) {
                  this.logger.log({
                    message: `No Lambda functions found - integration: ${integration.id} - region: ${region}`,
                  })
                  return
                }

                const detailFunction: LambdaReport[] = await Promise.all(
                  allLambda.map(async (lambda) => {
                    const eventSourceMapping =
                      await this.getEventFunctionMapping(
                        client,
                        lambda.FunctionName,
                      )
                    return {
                      ...lambda,
                      EventSourceMapping: eventSourceMapping,
                    }
                  }),
                )

                await this.storeLambdaReports(
                  detailFunction,
                  integration,
                  orgId,
                  region,
                )
                if (process.env.ENV_DEPLOY === ENV_DEPLOY.LOCAL) {
                  this.logger.log({
                    message: `✅ Lambda - integration: ${integration.id} - region: ${region}`,
                  })
                }
              } catch (e) {
                this.logger.error({
                  message: `❌ Lambda - integration: ${integration.id} - region: ${region}`,
                  error: `${e?.Code} - ${e?.message}`,
                })
              }
            }),
          )
        }),
      )

      return 'Done'
    } catch (e) {
      this.logger.error(e)
      return 'Failed'
    }
  }
}
