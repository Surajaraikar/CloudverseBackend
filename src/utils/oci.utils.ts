import { CipherData } from '@common/types/cipher-credentials'
import { AssetCostCardViewByIntegration } from '@modules/cloud-cost/entities/asset-cost-card-view-by-integration.entity'
import { CostSummaryByIntegrationType } from '@modules/cloud-cost/entities/cost-summary-by-integration.entity'
import { OCIUserAndPermissionScript } from '@modules/integrations/dto/oci-user-permission-script.dto'
import { BadRequestException, Logger } from '@nestjs/common'
import {
  CurrencyUnit,
  IntegrationStatus,
  Prisma,
  TagType,
} from '@prisma/client'

import * as fs from 'fs'
import { PrismaService } from '@modules/prisma/prisma.service'

import { common } from 'oci-sdk'
import StringUtils from './string.utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import { CurrencyService } from '@modules/currency/currency.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { DateRange } from '@common/entities/date-range.entity'
import IntegrationUtils from '@utils/integration.utils'

namespace OCIUtils {
  export const generateOciUserAndPermissionScript =
    (): OCIUserAndPermissionScript => {
      const publicKey = fs.readFileSync(
        process.env.PUBLIC_KEY_CLOUDVERSE_OCI,
        'utf8',
      )
      const ociUserAndPermissionScript: OCIUserAndPermissionScript = {
        createUserAndGroupScript: `PUBLIC_KEY="${publicKey}"
export CLOUDVERSE_USER_ID=$(oci iam user create \\
    --description "cloudverse" \\
    --name "cloudverse" \\
    --email "cloudverse-no-reply@cloudverse.ai" \\
    --query data.id --raw-output)
export CLOUDVERSE_GROUP_ID=$(oci iam group create \\
    --name "cloudverse" \\
    --description "cloudverse" \\
    --query data.id --raw-output)
oci iam group add-user \\
    --group-id $CLOUDVERSE_GROUP_ID \\
    --user-id $CLOUDVERSE_USER_ID
oci iam user api-key upload \\
    --user-id $CLOUDVERSE_USER_ID \\
    --key "$PUBLIC_KEY"`,
        createPolicyAndGrandPermissionScript: `export CLOUDVERSE_TENANCY_ID=$(oci iam compartment list --raw-output --query "data[?contains(\\"compartment-id\\",'.tenancy.')].\\"compartment-id\\" | [0]")
export CLOUDVERSE_POLICY_NAME=cloudverse-read-only
export CLOUDVERSE_STATEMENTS="[\\"define tenancy usage-report as ocid1.tenancy.oc1..aaaaaaaaned4fkpkisbwjlr56u7cj63lf3wffbilvqknstgtvzub7vhqkggq\\",\\"endorse group cloudverse to read objects in tenancy usage-report\\",\\"Allow group cloudverse to read usage-reports in tenancy\\"]"
oci iam policy create \\
  --compartment-id $CLOUDVERSE_TENANCY_ID \\
  --description "$CLOUDVERSE_POLICY_NAME" \\
  --name "$CLOUDVERSE_POLICY_NAME" \\
  --statements "$CLOUDVERSE_STATEMENTS"`,
        getTenancyId: `echo $CLOUDVERSE_TENANCY_ID`,
        getUserId: `echo $CLOUDVERSE_USER_ID`,
        regions: [
          'ap-chuncheon-1',
          'ap-mumbai-1',
          'ap-hyderabad-1',
          'ap-seoul-1',
          'ap-sydney-1',
          'ap-melbourne-1',
          'ap-osaka-1',
          'ap-tokyo-1',
          'ca-montreal-1',
          'ca-toronto-1',
          'eu-frankfurt-1',
          'eu-zurich-1',
          'sa-saopaulo-1',
          'uk-cardiff-1',
          'uk-london-1',
          'us-ashburn-1',
          'us-phoenix-1',
          'eu-amsterdam-1',
          'me-jeddah-1',
          'us-sanjose-1',
          'me-dubai-1',
          'sa-santiago-1',
          'sa-vinhedo-1',
          'il-jerusalem-1',
          'eu-marseille-1',
          'ap-singapore-1',
          'me-abudhabi-1',
          'eu-milan-1',
          'eu-stockholm-1',
          'af-johannesburg-1',
          'eu-paris-1',
          'mx-queretaro-1',
          'eu-madrid-1',
          'us-chicago-1',
          'mx-monterrey-1',
          'us-saltlake-2',
          'sa-bogota-1',
          'sa-valparaiso-1',
          'ap-singapore-2',
          'me-riyadh-1',
          'us-langley-1',
          'us-luke-1',
          'us-gov-ashburn-1',
          'us-gov-chicago-1',
          'us-gov-phoenix-1',
          'uk-gov-london-1',
          'uk-gov-cardiff-1',
          'ap-chiyoda-1',
          'ap-ibaraki-1',
          'me-dcc-muscat-1',
          'ap-dcc-canberra-1',
          'eu-dcc-milan-1',
          'eu-dcc-milan-2',
          'eu-dcc-dublin-2',
          'eu-dcc-rating-2',
          'eu-dcc-rating-1',
          'eu-dcc-dublin-1',
          'eu-jovanovac-1',
          'eu-madrid-2',
          'eu-frankfurt-2',
          'eu-dcc-zurich-1',
          'eu-crissier-1',
          'me-dcc-doha-1',
          'me-abudhabi-3',
          'ap-dcc-gazipur-1',
          'me-abudhabi-2',
          'me-abudhabi-4',
          'us-somerset-1',
          'us-thames-1',
        ],
      }
      return ociUserAndPermissionScript
    }

  export const buildTagKey = (
    orgId: number,
    key: string,
    type: string,
    value: string,
  ) => {
    return `${orgId}@@${key}@@${type}@@${value}`
  }
  export const getOCIProvider = (
    tenancyId: string,
    userId: string,
    region: string,
  ) => {
    const ociConfigData = {
      fingerprint: process.env.FINGERPRINT_CLOUDVERSE_OCI,
      key_file: fs.readFileSync(process.env.PRIVATE_KEY_CLOUDVERSE_OCI, 'utf8'),
      passphrase: null,
      region: common.Region.fromRegionId(region),
    }

    const configurationFileOracle =
      new common.SimpleAuthenticationDetailsProvider(
        tenancyId,
        userId,
        ociConfigData.fingerprint,
        ociConfigData.key_file,
        ociConfigData.passphrase,
        ociConfigData.region,
      )
    return configurationFileOracle
  }

  export const getSummaryCostServiceOracle = async (
    orgId: number,
    integrationIds: number[],
    period: DateRange,
    securityService: SecurityService,
    currencyService: CurrencyService,
    prisma: PrismaService,
    logger: Logger,
  ) => {
    const allActiveOracleAccount = await prisma.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        id: {
          in: integrationIds,
        },
        provider: CloudProvider.ORACLE,
        isDeleted: false,
        isConnected: true,
        status: IntegrationStatus.ACTIVE,
      },
      select: { id: true, credentials: true },
    })

    if (allActiveOracleAccount.length == 0) return []

    const oracleAccountIds = []
    const oracleTenancyIdList = []

    for (const account of allActiveOracleAccount) {
      const decryptedCredentials = await securityService.decrypt(
        account.credentials as CipherData,
      )
      const { tenancyId } = decryptedCredentials

      oracleAccountIds.push(account.id)
      oracleTenancyIdList.push(tenancyId)
    }

    const queryOracle = Prisma.sql`
    SELECT 
      ocau."serviceName", 
    SUM(CASE 
            WHEN ocau."chargePeriodStart" >= DATE_TRUNC('month', NOW()) 
            THEN ocau."billedCost" 
            ELSE 0 
        END) AS "currentCost",
    SUM(CASE 
            WHEN ocau."chargePeriodStart" >= DATE_TRUNC('month', NOW()) - INTERVAL '1 month' 
              AND ocau."chargePeriodStart" < DATE_TRUNC('month', NOW()) 
            THEN ocau."billedCost" 
            ELSE 0 
        END) AS "prevCost"
    FROM 
        cloud_provider_driver.oracle_cost_and_usage ocau
    WHERE 
        ocau."subAccountId" in (${Prisma.join(oracleTenancyIdList)})
        AND ocau."integrationId" in (${Prisma.join(oracleAccountIds)})
        AND ocau."chargePeriodStart" >= ${period.from}
        AND ocau."chargePeriodStart" < ${period.to}
    GROUP BY 
        ocau."serviceName"`

    const resOracle = await prisma
      .connectSlaveDB()
      .$queryRaw<CostSummaryByIntegrationType[]>(queryOracle)
      .catch((e) => {
        logger.warn(e)
        throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
      })

    const oracleServiceMapping: AssetCostCardViewByIntegration[] = []

    for (const item of resOracle) {
      const currentCost = await currencyService.convertToUSD(
        item.currentCost,
        CurrencyUnit.SGD,
      )
      const prevCost = await currencyService.convertToUSD(
        item.prevCost,
        CurrencyUnit.SGD,
      )
      oracleServiceMapping.push({
        category: StringUtils.convertSnakeToCapitalized(item.serviceName),
        provider: CloudProvider.ORACLE,
        currentCost: currentCost,
        prevCost: prevCost,
        details: [],
        currencyUnit: CurrencyUnit.USD,
        clickable: true,
      })
    }
    return oracleServiceMapping
  }

  export const syncTagFromOracleCurToTag = async (
    prisma: PrismaService,
    logger: Logger,
    orgId: number,
    integrationId: number,
  ) => {
    const listTag = await prisma.oracleCostAndUsage.findMany({
      where: {
        orgId,
        integrationId,
      },
      select: {
        tags: true,
      },
    })

    const upsertPromises = []
    const uniqueTagList = new Set()
    for (const item of listTag) {
      Object.entries(item.tags).map(([key, value]) => {
        const uniqueKey = OCIUtils.buildTagKey(
          orgId,
          key,
          TagType.LINE_ITEM,
          value,
        )
        if (!uniqueTagList.has(uniqueKey)) {
          uniqueTagList.add(uniqueKey)
          upsertPromises.push(
            prisma.tag.upsert({
              where: {
                UQ_Tag_OrgId_Provider_Type_Key_Value: {
                  provider: CloudProvider.ORACLE,
                  orgId: orgId,
                  key: key,
                  type: TagType.LINE_ITEM,
                  value: value as string,
                },
              },
              create: {
                orgId: orgId,
                key: key,
                value: value as string,
                type: TagType.LINE_ITEM,
              },
              update: {
                value: value,
              },
            }),
          )
        }
      })
    }
    try {
      await prisma.$transaction(upsertPromises)
    } catch (error) {
      logger.error('Error during upsert:', error)
      throw new BadRequestException(ErrorMessage.DATABASE_QUERY_ERROR)
    }
  }
}

export default OCIUtils
