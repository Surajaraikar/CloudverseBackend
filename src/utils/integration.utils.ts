import { Prisma, PrismaClient } from '@prisma/client'

namespace IntegrationUtils {
  export const getPrismaOrgIdQueryInput = (
    orgId: number,
  ): Prisma.IntegrationWhereInput => {
    return {
      OR: [
        {
          orgId: {
            equals: orgId,
          },
        },
        {
          subOrgAccountMapping: {
            some: {
              orgId: { equals: orgId },
            },
          },
        },
      ],
    }
  }

  export const getPrismaOrgIdQueryInputWithOperator = (
    orgIds: number[],
    prismaOperator: string,
  ): any => {
    if (prismaOperator === 'in') {
      return {
        OR: [
          {
            orgId: {
              in: orgIds,
            },
          },
          {
            subOrgAccountMapping: {
              some: {
                orgId: { in: orgIds },
              },
            },
          },
        ],
      }
    }
    return {
      AND: [
        {
          orgId: {
            notIn: orgIds,
          },
        },
        {
          subOrgAccountMapping: {
            every: {
              orgId: { notIn: orgIds },
            },
          },
        },
      ],
    }
  }

  export const getStringSqlOrgIdQueryStatement = (
    orgId: number,
  ): {
    join: string
    where: string
    selectOrgId: string
  } => {
    return {
      join: `
        LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
          ON soam."integrationId" = i.id AND soam."orgId" = ${orgId}
      `,
      where: `(i."orgId" = ${orgId} OR soam."orgId" = ${orgId})`,
      selectOrgId: 'coalesce(soam."orgId", i."orgId")',
    }
  }

  export const getPrismaSqlOrgIdQueryStatement = (
    orgId: number,
  ): {
    join: Prisma.Sql
    where: Prisma.Sql
  } => {
    return {
      join: Prisma.sql`
        LEFT JOIN cloud_provider_driver.sub_org_account_mapping soam
          ON soam."integrationId" = i.id AND soam."orgId" = ${orgId}
      `,
      where: Prisma.sql`(i."orgId" = ${orgId} OR soam."orgId" = ${orgId})`,
    }
  }

  export const getIntegrationIdsByOrg = async (
    orgId: number,
    prismaService: PrismaClient,
  ): Promise<number[]> => {
    const integrations = await prismaService.integration.findMany({
      where: {
        ...IntegrationUtils.getPrismaOrgIdQueryInput(orgId),
        isDeleted: false,
        status: 'ACTIVE',
      },
      select: { id: true },
    })

    return integrations.map((integration) => integration.id)
  }
}

export default IntegrationUtils
