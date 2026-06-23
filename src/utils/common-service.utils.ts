import { ScopeTypeEnum } from '@common/enums/scope-type.enum'

import { PrismaService } from '@modules/prisma/prisma.service'
import { Logger } from '@nestjs/common'
import { CloudProvider, Prisma } from '@prisma/client'
import IntegrationUtils from '@utils/integration.utils'

namespace CommonServiceUtils {
  export async function getAwsUnallocatedResourceIds(
    orgId: number,
    prisma: PrismaService,
    logger: Logger,
  ): Promise<number[]> {
    try {
      const orgQuery = IntegrationUtils.getPrismaSqlOrgIdQueryStatement(orgId)
      const resourceDataIdsFromByTagProductQuery = Prisma.sql`
          SELECT
            DISTINCT (rd.id) AS "resource_id"
          FROM
            cloud_provider_driver.resource_data rd
          LEFT OUTER JOIN cloud_provider_driver.job_info ji 
            ON
                rd."jobInfoId" = ji.id
          LEFT OUTER JOIN cloud_provider_driver.integration i 
            ON
                ji."integrationId" = i.id
          ${orgQuery.join}
          LEFT JOIN cloud_provider_driver.product_mapping pm
            ON
            pm."resourceDataId" = rd.id
          LEFT JOIN platform_iam."ProductFilterScope" pfs 
            ON
            pfs."productId" = pm."productId"
          LEFT JOIN platform_iam."ProductFilterRule" pfr 
            ON
            pfr."productFilterScopeId" = pfs.id
          WHERE
            ${orgQuery.where}
            AND i."provider"::TEXT = ${CloudProvider.AWS}
            AND rd."isDeleted" = FALSE
            AND i."isDeleted" = FALSE
            AND pm."isDeleted" = FALSE
            AND pfr."type"::TEXT = ${ScopeTypeEnum.TAG}
        `

      // TODO: Not include in this scope
      //   const resourceDataIdsFromByTagCommonServicesQuery = Prisma.sql`
      //   SELECT
      //     DISTINCT (rd.id) AS "resource_id"
      //   FROM
      //     cloud_provider_driver.resource_data rd
      //   LEFT OUTER JOIN cloud_provider_driver.job_info ji
      //     ON
      //         rd."jobInfoId" = ji.id
      //   LEFT OUTER JOIN cloud_provider_driver.integration i
      //     ON
      //         ji."integrationId" = i.id
      //   LEFT JOIN cloud_provider_driver.common_service_mapping csm
      //     ON
      //     csm."resourceDataId" = rd.id
      //   LEFT JOIN platform_iam."ProductFilterScope" pfs
      //     ON
      //     pfs."commonServiceId"  = csm."commonServiceId"
      //   LEFT JOIN platform_iam."ProductFilterRule" pfr
      //     ON
      //     pfr."productFilterScopeId" = pfs.id
      //   WHERE
      //     i."orgId" = ${orgId}
      //     AND i."provider"::TEXT = ${CloudProvider.AWS}
      //     AND rd."isDeleted" = FALSE
      //     AND i."isDeleted" = FALSE
      //     AND csm."isDeleted" = FALSE
      //     AND pfr."type"::TEXT = ${ScopeTypeEnum.TAG}
      // `

      const promises = await Promise.allSettled([
        prisma.$queryRaw<
          {
            resource_id: number
          }[]
        >(resourceDataIdsFromByTagProductQuery),
        // this.prisma.$queryRaw<
        //   {
        //     resource_id: number
        //   }[]
        // >(resourceDataIdsFromByTagCommonServicesQuery),
      ])
      const rsIdsFromProduct =
        promises[0].status === 'fulfilled' ? promises[0].value : []

      const rdIdsFromCS = []
      // const rdIdsFromCS =
      //   promises[1].status === 'fulfilled' ? promises[1].value : []

      let mergedIds = [...rdIdsFromCS, ...rsIdsFromProduct].map(
        (item) => item.resource_id,
      )

      if (orgId === Number(process.env.DRL_ORG_ID)) {
        // IF DRL, remove all resources has key Project
        const resourceDataIdsFromByTagProjectQuery = Prisma.sql`
            SELECT rd.id
            FROM cloud_provider_driver.resource_data rd
                     LEFT JOIN cloud_provider_driver.tag_mapping tm ON
                rd.id = tm."resourceDataId"
                     LEFT JOIN cloud_provider_driver.tag t ON
                t.id = tm."tagId"
            WHERE t."orgId" = ${orgId}
              AND t."key" = 'Project'
              AND t."isDeleted" = FALSE
        `
        const projectResourceIds = await prisma.connectSlaveDB().$queryRaw<
          {
            id: number
          }[]
        >(resourceDataIdsFromByTagProjectQuery)
        const projectResourceIdsArr = projectResourceIds.map((item) => item.id)
        mergedIds.push(...projectResourceIdsArr)
      }

      // remove duplicate ids in mergedIds
      mergedIds = Array.from(new Set(mergedIds))

      const excludeCsIdsQuery =
        mergedIds.length > 0
          ? `AND rd.id NOT IN (${mergedIds.join(',')})`
          : `AND TRUE`

      const unallocatedResourceIdsQuery = `
          SELECT DISTINCT (rd.id) 
          FROM
            cloud_provider_driver.resource_data rd
          LEFT JOIN cloud_provider_driver.job_info ji 
          ON rd."jobInfoId" = ji.id 
          LEFT JOIN cloud_provider_driver.integration i 
          ON ji."integrationId" = i.id 
          ${orgQuery.join}
          WHERE
            rd."isDeleted" = FALSE
            AND ${orgQuery.where}
            AND i.provider = 'AWS'
            AND i."isDeleted" = FALSE
            ${excludeCsIdsQuery}
        `

      const unallocatedResourceIds = await prisma
        .connectSlaveDB()
        .$queryRawUnsafe<
          {
            id: number
          }[]
        >(unallocatedResourceIdsQuery)

      const resourceDataIds = unallocatedResourceIds.map((item) => item.id)

      return resourceDataIds
    } catch (e) {
      logger.error('Error in getUnallocatedResourceIds', e)
    }
  }
}

export default CommonServiceUtils
