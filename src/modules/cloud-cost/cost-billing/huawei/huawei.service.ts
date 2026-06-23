import { Injectable, Logger } from '@nestjs/common'
import moment from 'moment'
import { Integration } from '../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '../../../../common/interfaces/huawei/huawei-credentials.interface'
import { HttpUtils } from '../../../../utils'
import { HuaweiUtils } from '../../../../utils/huawei.utils'
import { SecurityService } from '../../../security/security.service'
import { DATE_FORMAT } from '@common/constants/time.constant'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiCostBillingApiService
  implements CloudApiMethodsInterface<any>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(HuaweiCostBillingApiService.name)

  /**
   * Get the appropriate BSS (Business Support System) endpoint based on cloud instance
   */
  private getBssEndpoint(cloudInstance: string): string {
    const endpoints = {
      [HuaweiCloudInstance.INTERNATIONAL]: 'https://bss-intl.myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'https://bss.myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'https://bss.myhuaweicloud.eu',
    }

    return (
      endpoints[cloudInstance] || endpoints[HuaweiCloudInstance.INTERNATIONAL]
    )
  }

  async fetchAll(integration: Integration): Promise<any[]> {
    const endDate = new Date()
    if (integration.isSyncHistorical) {
      const startDate = moment(endDate).subtract(1, 'year').toDate()
      return await this.fetchCostByDate(integration, startDate, endDate)
    } else {
      const startDate = moment(endDate).subtract(2, 'day').toDate()
      return await this.fetchCostByDate(integration, startDate, endDate)
    }
  }

  async fetchCostByDate(
    integration: Integration,
    startDate: Date,
    endDate: Date,
  ): Promise<any[]> {
    try {
      const { credentials, variant } = integration
      const cloudInstance =
        variant?.cloudInstance || HuaweiCloudInstance.INTERNATIONAL
      const bssEndpoint = this.getBssEndpoint(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const conditionBody = {
        time_condition: {
          time_measure_id: 1, // 1: day, 2: month
          begin_time: moment(startDate).format(DATE_FORMAT.DATE),
          end_time: moment(endDate).format(DATE_FORMAT.DATE),
        },
        groupby: [
          {
            type: 'dimension',
            key: 'CHARGING_MODE',
          },
        ],
        cost_type: 'ORIGINAL_COST',
        amount_type: 'PAYMENT_AMOUNT',
      }
      const listCostRequest = {
        method: 'POST',
        url: `${bssEndpoint}/v4/costs/cost-analysed-bills/query`,
      }

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      const op = signer.sign(
        signer.makeHttpRequest(
          listCostRequest.method,
          listCostRequest.url,
          {},
          JSON.stringify(conditionBody),
        ),
      )
      this.logger.debug(
        'Fetching cost with request body: ' + JSON.stringify(conditionBody),
      )
      this.logger.debug(
        'Fetching cost with signed headers: ' + JSON.stringify(op.headers),
      )
      this.logger.debug('Fetching cost from URL: ' + listCostRequest.url)
      const response = await HttpUtils.postJson(
        listCostRequest.url,
        conditionBody,
        op.headers,
      )
      return [response]
    } catch (e) {
      this.logger.warn(
        `Error fetching cost from billing: ${e.message}, integration: ${integration.id} ${e.stack}`,
      )
    }
  }

  /**
   * Get IAM permissions for the current credentials
   * Returns a list of permission names (e.g., "bss:bill:get", "iam:users:list")
   */
  async getIamPermissions(integration: Integration): Promise<string[]> {
    try {
      const { credentials, variant } = integration
      const cloudInstance =
        variant?.cloudInstance || HuaweiCloudInstance.INTERNATIONAL

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      const iamEndpoint = this.getIamEndpoint(cloudInstance)

      // Step 1: Get user ID from access key
      const getUserRequest = {
        method: 'GET',
        url: `${iamEndpoint}/v3.0/OS-CREDENTIAL/credentials/${accessKey}`,
      }

      let op = signer.sign(
        signer.makeHttpRequest(getUserRequest.method, getUserRequest.url),
      )

      this.logger.debug('Fetching user info from: ' + getUserRequest.url)
      const userResponse = await HttpUtils.getJson(
        getUserRequest.url,
        {},
        op.headers,
      )

      const userId = userResponse?.credential?.user_id
      if (!userId) {
        this.logger.warn('Unable to retrieve user ID from credentials')
        return []
      }

      this.logger.debug(`Retrieved user ID: ${userId}`)

      // Step 2: Get user details to find domain/account ID
      const getUserDetailRequest = {
        method: 'GET',
        url: `${iamEndpoint}/v3/users/${userId}`,
      }

      op = signer.sign(
        signer.makeHttpRequest(
          getUserDetailRequest.method,
          getUserDetailRequest.url,
        ),
      )

      this.logger.debug('Fetching user details from: ' + getUserDetailRequest.url)
      const userDetailResponse = await HttpUtils.getJson(
        getUserDetailRequest.url,
        {},
        op.headers,
      )

      const domainId = userDetailResponse?.user?.domain_id
      this.logger.debug(`Retrieved domain ID: ${domainId}`)

      // Step 3: List projects to get project IDs for role queries
      const listProjectsRequest = {
        method: 'GET',
        url: `${iamEndpoint}/v3/projects`,
      }

      op = signer.sign(
        signer.makeHttpRequest(
          listProjectsRequest.method,
          listProjectsRequest.url,
        ),
      )

      this.logger.debug('Fetching projects from: ' + listProjectsRequest.url)
      const projectsResponse = await HttpUtils.getJson(
        listProjectsRequest.url,
        {},
        op.headers,
      )

      const permissions: Set<string> = new Set()

      // Step 4: Get domain-level roles for the user
      if (domainId) {
        try {
          const domainRolesRequest = {
            method: 'GET',
            url: `${iamEndpoint}/v3/domains/${domainId}/users/${userId}/roles`,
          }

          op = signer.sign(
            signer.makeHttpRequest(
              domainRolesRequest.method,
              domainRolesRequest.url,
            ),
          )

          this.logger.debug('Fetching domain roles from: ' + domainRolesRequest.url)
          const domainRolesResponse = await HttpUtils.getJson(
            domainRolesRequest.url,
            {},
            op.headers,
          )

          if (domainRolesResponse?.roles) {
            for (const role of domainRolesResponse.roles) {
              if (role.display_name) {
                permissions.add(`role:${role.display_name}`)
              }
              if (role.name) {
                permissions.add(`role:${role.name}`)
              }

              // Try to get detailed policy information
              await this.extractRolePermissions(role, iamEndpoint, signer, permissions)
            }
          }
        } catch (error) {
          this.logger.warn(
            `Error fetching domain-level roles: ${error.message}`,
          )
        }
      }

      // Step 5: Get project-level roles for each project
      if (projectsResponse?.projects) {
        for (const project of projectsResponse.projects) {
          try {
            const projectRolesRequest = {
              method: 'GET',
              url: `${iamEndpoint}/v3/projects/${project.id}/users/${userId}/roles`,
            }

            op = signer.sign(
              signer.makeHttpRequest(
                projectRolesRequest.method,
                projectRolesRequest.url,
              ),
            )

            this.logger.debug(
              `Fetching project roles for ${project.name} from: ${projectRolesRequest.url}`,
            )
            const projectRolesResponse = await HttpUtils.getJson(
              projectRolesRequest.url,
              {},
              op.headers,
            )

            if (projectRolesResponse?.roles) {
              for (const role of projectRolesResponse.roles) {
                if (role.display_name) {
                  permissions.add(`role:${role.display_name}`)
                }
                if (role.name) {
                  permissions.add(`role:${role.name}`)
                }

                // Try to get detailed policy information
                await this.extractRolePermissions(role, iamEndpoint, signer, permissions)
              }
            }
          } catch (error) {
            this.logger.warn(
              `Error fetching project-level roles for ${project.name}: ${error.message}`,
            )
          }
        }
      }

      return Array.from(permissions).sort()
    } catch (e) {
      this.logger.warn(
        `Error fetching IAM permissions: ${e.message}, integration: ${integration.id}`,
      )
      this.logger.error(e.stack)
      return []
    }
  }

  /**
   * Helper method to extract permissions from a role
   */
  private async extractRolePermissions(
    role: any,
    iamEndpoint: string,
    signer: HuaweiUtils.HuaweiSign,
    permissions: Set<string>,
  ): Promise<void> {
    if (!role.id) return

    try {
      const policyDetailRequest = {
        method: 'GET',
        url: `${iamEndpoint}/v3/roles/${role.id}`,
      }

      const op = signer.sign(
        signer.makeHttpRequest(
          policyDetailRequest.method,
          policyDetailRequest.url,
        ),
      )

      const policyDetail = await HttpUtils.getJson(
        policyDetailRequest.url,
        {},
        op.headers,
      )

      // Extract permissions from policy statements
      if (policyDetail?.role?.policy?.Statement) {
        for (const statement of policyDetail.role.policy.Statement) {
          if (statement.Action && Array.isArray(statement.Action)) {
            statement.Action.forEach((action) => permissions.add(action))
          } else if (statement.Action) {
            permissions.add(statement.Action)
          }
        }
      }
    } catch (error) {
      this.logger.debug(
        `Could not fetch policy details for role ${role.id}: ${error.message}`,
      )
    }
  }

  /**
   * Get the appropriate IAM endpoint based on cloud instance
   */
  private getIamEndpoint(cloudInstance: string): string {
    const endpoints = {
      [HuaweiCloudInstance.INTERNATIONAL]:
        'https://iam.ap-southeast-3.myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'https://iam.cn-north-4.myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'https://iam.myhuaweicloud.eu',
    }

    return (
      endpoints[cloudInstance] || endpoints[HuaweiCloudInstance.INTERNATIONAL]
    )
  }
}
