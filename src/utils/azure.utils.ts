import { BadRequestException, Logger } from '@nestjs/common'
import { ComputeManagementClient } from '@azure/arm-compute'
import { StorageManagementClient, StorageAccount } from '@azure/arm-storage'
import { ClientSecretCredential } from '@azure/identity'
import { CloudProvider } from '@prisma/client'
import Base64Utils from './base64.utils'
import TokenUtil from './token.util'
import { AzureCredentialsInterface } from '@common/interfaces/azure'
import HttpUtils from './http.utils'
import moment from 'moment'
import { AzureSubscriptionInfo } from '../modules/integrations/dto/azure-subscriptions.dto'
import { PermissionType } from '../common/enums/permission-type.enum'

const CLOUDVERSE_ROLE_NAME = 'CloudVerse Role'
const APPLICATION_ID_VARIABLE_NAME = 'applicationId'
namespace AzureUtils {
  const logger = new Logger('AzureUtils')

  export const generateAuthorizationLink = async (integrationInfo) => {
    const authorizationHost = process.env.AZURE_AUTHORIZATION_HOST
    const clientId = process.env.AZURE_CLIENT_ID
    const redirectUri = process.env.AZURE_REDIRECT_URI
    const responseType = 'code'

    // TODO: update scopes
    const scope = encodeURIComponent(
      'offline_access https://management.azure.com/user_impersonation',
    )

    const callbackToken = TokenUtil.createTokenJwt(
      integrationInfo,
      process.env.JWT_SECRET,
    )

    const state = await Base64Utils.encode(
      JSON.stringify({
        callbackToken,
        provider: CloudProvider.AZURE,
      }),
    )

    return (
      `${authorizationHost}` +
      `?client_id=${clientId}` +
      `&redirect_uri=${redirectUri}` +
      `&state=${state}` +
      `&scope=${scope}` +
      `&response_type=${responseType}`
    )
  }

  export const getClientSecretCredential = (
    tenantId: string,
    clientId: string,
    clientSecret: string,
  ) => {
    return new ClientSecretCredential(
      tenantId,
      clientId || process.env.AZURE_CLIENT_ID,
      clientSecret || process.env.AZURE_CLIENT_SECRET,
    )
  }

  export const getResourceGroupFromInstanceId = (instanceId: string) => {
    const temp = instanceId.split('/resourceGroups/')[1]
    return temp?.split('/')[0] || ''
  }

  export const getInstanceStatusFromAzure = async (
    computeClient: ComputeManagementClient,
    resourceGroup: string,
    instanceName: string,
  ): Promise<string> => {
    try {
      const instanceView = await computeClient.virtualMachines.instanceView(
        resourceGroup,
        instanceName,
      )

      const statusCode =
        instanceView?.statuses[1]?.code || instanceView?.statuses[0]?.code

      return (statusCode && statusCode.split('/')[1]) || ''
    } catch (e) {
      throw new BadRequestException(e)
    }
  }

  export const getAccessToken = async (
    credentials: AzureCredentialsInterface,
  ): Promise<string> => {
    const { tenantId, clientSecret, clientId } = credentials

    const identityClient = getClientSecretCredential(
      tenantId,
      clientId,
      clientSecret,
    )

    const data = await identityClient.getToken(
      `https://management.azure.com/.default`,
    )

    return data.token
  }

  export const getIdFromPath = (path: string): string => {
    const temp = path.split('/')
    return temp[temp.length - 1]
  }

  export const listStorageAccountsBySubscriptionId = async (
    credentials: AzureCredentialsInterface,
  ): Promise<StorageAccount[]> => {
    const { tenantId, subscriptionId, clientId, clientSecret } = credentials
    try {
      const client = new StorageManagementClient(
        AzureUtils.getClientSecretCredential(tenantId, clientId, clientSecret),
        subscriptionId,
      )

      return await (
        await client.storageAccounts.list().byPage().next()
      ).value
    } catch (e) {
      logger.error(
        `Fetch all storage account by subscriptionId ${subscriptionId} faild`,
        e,
      )
      return []
    }
  }

  export const fetchCostByQuery = async (
    credentials: AzureCredentialsInterface,
    query,
    hasNext,
  ) => {
    const { subscriptionId } = credentials
    const accessToken = await AzureUtils.getAccessToken(credentials)
    const scope = `https://management.azure.com/subscriptions/${subscriptionId}/providers/Microsoft.CostManagement/query?api-version=2021-10-01`
    return HttpUtils.postJson(hasNext ? hasNext : scope, query, {
      Authorization: `Bearer ${accessToken}`,
    })
  }

  export const fetchCostReportEA = async (
    credentials: AzureCredentialsInterface,
    query,
    hasNext,
  ) => {
    const { enrollmentNumber, eaToken } = credentials
    const {
      timePeriod: { from, to },
    } = query
    const scope = `https://consumption.azure.com/v3/enrollments/${enrollmentNumber}/usagedetailsbycustomdate?startTime=${from}&endTime=${to}`
    return HttpUtils.getJson(hasNext ? hasNext : scope, null, {
      Authorization: `Bearer ${eaToken}`,
    })
  }

  export const fetchCurrencyReportEA = async (
    credentials: AzureCredentialsInterface,
  ) => {
    const { enrollmentNumber, eaToken } = credentials
    let res
    try {
      const scope = `https://consumption.azure.com/v3/enrollments/${enrollmentNumber}/balancesummary`
      res = await HttpUtils.getJson(scope, null, {
        Authorization: `Bearer ${eaToken}`,
      })
    } catch (e) {
      logger.error('Fetch currency report EA failed', e)
    }
    // If not found, get previous period
    if (!res) {
      try {
        // Get previous period
        const billingPeriod = moment()
          .utc()
          .subtract(1, 'month')
          .startOf('month')
          .format('YYYYMM')
        const scope = `https://consumption.azure.com/v3/enrollments/${enrollmentNumber}/billingPeriods/${billingPeriod}/balancesummary`
        res = await HttpUtils.getJson(scope, null, {
          Authorization: `Bearer ${eaToken}`,
        })
      } catch (e) {
        logger.error('Fetch currency report EA failed with prerous period', e)
      }
    }
    if (res?.length > 0) {
      return res[0].currencyCode?.replaceAll(' ', '') || 'USD' // remove space
    } else {
      return 'USD'
    }
  }
  export const buildRoleCreationScript = (
    subscriptionIds: string[],
    permissionType?: PermissionType,
  ) => {
    const vmSchedulerActions = [
      'Microsoft.Compute/virtualMachines/start/action',
      'Microsoft.Compute/virtualMachines/deallocate/action',
      'Microsoft.Compute/virtualMachines/read',
    ]

    const baseActions = [
      '*/read',
      'Microsoft.Advisor/recommendations/suppressions/write',
    ]

    const allActions =
      permissionType === PermissionType.SCHEDULER
        ? [...baseActions, ...vmSchedulerActions]
        : baseActions

    return `
    roleName="${CLOUDVERSE_ROLE_NAME}"
    operation="create"

    # Check if role exists
    role=$(az role definition list --query "[?roleName=='$roleName'].{Name:roleName}" --output tsv)

    if [ -z "$role" ]
    then
        echo "Role does not exist. Creating new role..."
        operation="create"
    else
        echo "Role exists. Updating role..."
        operation="update"
    fi

    az role definition $operation --role-definition '{
      "Name": "${CLOUDVERSE_ROLE_NAME}",
      "Description": "View all resources and dismiss recommendations.",
      "AssignableScopes": ${JSON.stringify(
        subscriptionIds.map((id) => `/subscriptions/${id}`),
      )},
      "Actions": ${JSON.stringify(allActions)},
      "NotActions": [],
      "DataActions": [],
      "NotDataActions": []
    }'
    echo "Done"
    `
  }

  export const buildRoleAssignmentScript = (
    subscriptionIds: string[],
    clientId?: string,
    permissionType: PermissionType = PermissionType.BASIC
  ) => {
    return `
    ${APPLICATION_ID_VARIABLE_NAME}=$(az ad sp show --id ${
      clientId || process.env.AZURE_CLIENT_ID
    } --query id --output tsv)
    ${AzureUtils.buildRoleCreationScript(subscriptionIds, permissionType)}
    ${subscriptionIds.map((subscriptionId) => {
      return `
      echo "Assigning role to subscription ${subscriptionId}..."
      az role assignment create --assignee-principal-type ServicePrincipal --role "${CLOUDVERSE_ROLE_NAME}" --scope /subscriptions/${subscriptionId} --assignee-object-id $${APPLICATION_ID_VARIABLE_NAME}
      
      `
    })}
    `
  }

  export const fetchAzureSubscription = async (
    credentials: AzureCredentialsInterface,
    billingAccountId: string,
  ): Promise<AzureSubscriptionInfo[]> => {
    const accessToken = await AzureUtils.getAccessToken(credentials)
    const subscription = {}
    // Get subscription linked with billing account and subscription from tenant, then combine them

    // Get subscription linked with billing account
    try {
      const scope = `https://management.azure.com/providers/Microsoft.Billing/billingAccounts/${billingAccountId}/billingSubscriptions?api-version=2021-10-01`
      const res = await HttpUtils.getJson(
        scope,
        {},
        {
          Authorization: `Bearer ${accessToken}`,
        },
      )
      res.value?.forEach((sub) => {
        if (sub.properties?.productType === 'Usage based') {
          subscription[sub.name] = {
            subscriptionId: sub.name,
            subscriptionName: sub.properties?.displayName,
          }
        }
      })
    } catch (e) {
      logger.error('Fetch azure subscription failed', e)
    }

    // Get subscription from tenant
    try {
      const scope = `https://management.azure.com/subscriptions?api-version=2024-03-01`
      const res = await HttpUtils.getJson(
        scope,
        {},
        {
          Authorization: `Bearer ${accessToken}`,
        },
      )
      res.value?.forEach((sub) => {
        subscription[sub.subscriptionId] = {
          subscriptionId: sub.subscriptionId,
          subscriptionName: sub.displayName,
        }
      })
    } catch (e) {
      logger.error('Fetch azure subscription failed', e)
    }
    return Object.values(subscription)
  }

  export const parseAzureDate = (dateString: string) => {
    const year = dateString.substring(0, 4)
    const month = dateString.substring(4, 6)
    const day = dateString.substring(6, 8)
    return new Date(`${year}-${month}-${day}`)
  }
}

export default AzureUtils
