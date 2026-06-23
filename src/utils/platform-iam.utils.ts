import { Logger } from '@nestjs/common'
import { PerspectiveType } from '@prisma/client'
import { ProductInfoInterface } from '@common/interfaces/product/product.interface'
import { PerspectiveHierarchyInfoInterface } from '@common/interfaces/perspective-hierarchy/perspective-hierarchy.interface'
import { HttpUtils } from './index'
import { PerspectivePermissionEntity } from '@modules/product-mapping/entities/perspective-permission.entity'

const logger = new Logger('PlatformIAMUtils')
namespace PlatformIAMUtils {
  export const getOrgCharts = async (orgId: number, accessToken: string) => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(process.env.IAM_API_URI, 'organizations', orgId),
      {},
      {
        Authorization: accessToken,
      },
    )

    return res?.OrganizationCharts
  }

  export const bindingResourceByPolicy = async (
    orgId: number,
    policyIds: number[],
    dataTags,
  ) => {
    const res = await HttpUtils.postJson(
      HttpUtils.buildUri(process.env.IAM_API_URI, 'policy'),
      {
        orgId,
        policyIds,
        resources: dataTags,
      },
      {},
    )

    return res
  }

  export const getOrgChartsBySystem = async (
    orgId: number,
    accessToken: string,
  ) => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(
        process.env.IAM_API_URI,
        'organizations',
        orgId,
        'by-system',
      ),
      {},
      {
        Authorization: `Bearer ${accessToken}`,
      },
    )

    return res?.OrganizationCharts
  }

  export const updatePolicyJobStatus = async (
    orgId: number,
    dataPolicy: any[],
  ) => {
    const res = await HttpUtils.postJson(
      HttpUtils.buildUri(
        process.env.IAM_API_URI,
        'policy',
        'update-run-status',
      ),
      {
        orgId,
        policies: dataPolicy,
      },
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
      },
    )

    return res
  }

  export const getActiveProductIds = async (
    orgId: number,
    perspectiveType?: PerspectiveType,
  ): Promise<number[]> => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(process.env.IAM_API_URI, 'product', 'active-list'),
      { perspectiveType },
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )

    return res?.products?.map((p) => p.id) || []
  }

  export const getActiveProductIdsByHierarchy = async (
    orgId: number,
    hierarchyId?: number,
  ): Promise<number[]> => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(
        process.env.IAM_API_URI,
        'perspective-hierarchy',
        'active-products',
      ),
      { hierarchyId },
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )

    return res?.products?.map((p) => p.id) || []
  }

  export const getActiveProductById = async (
    orgId: number,
    id: number,
  ): Promise<ProductInfoInterface> => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(process.env.IAM_API_URI, 'product', id),
      {},
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )

    return res
  }

  export const getActiveProducts = async (
    orgId: number,
    perspectiveType?: PerspectiveType,
  ): Promise<ProductInfoInterface[]> => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(process.env.IAM_API_URI, 'product', 'active-list'),
      { perspectiveType },
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )

    return res?.products || []
  }

  export const getPerspectiveHierarchiesAndEntities = async (
    orgId: number,
  ): Promise<{
    perspectiveHierarchies: PerspectiveHierarchyInfoInterface[]
    entities: ProductInfoInterface[]
  }> => {
    const res = await HttpUtils.getJson(
      HttpUtils.buildUri(
        process.env.IAM_API_URI,
        'perspective-hierarchy',
        'active-nodes',
      ),
      {},
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )
    return {
      perspectiveHierarchies: res?.perspectiveHierarchies || [],
      entities: res?.entities || [],
    }
  }

  export const getActiveCommonServices = async (
    orgId: number,
    ids?: number[],
  ): Promise<ProductInfoInterface[]> => {
    const res = await HttpUtils.getJson(
      `${process.env.IAM_API_URI}/common-service`,
      { ids },
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )

    return res || []
  }

  export const getUserInfoByEmails = async (
    orgId: number,
    emails: string[],
    accessToken: string,
  ) => {
    try {
      const res = await HttpUtils.postJson(
        HttpUtils.buildUri(process.env.IAM_API_URI, 'users'),
        { emails },
        {
          'x-org-id': orgId,
          Authorization: `${accessToken}`,
        },
      )

      const userInfos = res?.data.reduce((ac, a) => {
        return {
          ...ac,
          [`${a.email}`]: a,
        }
      }, {})

      return userInfos || []
    } catch (e) {
      logger.error(e)
      return []
    }
  }

  export const getNumberOfCommonServicesPoolsCreated = (
    orgId: number,
  ): Promise<number> => {
    return HttpUtils.getJson(
      HttpUtils.buildUri(
        process.env.IAM_API_URI,
        'common-service',
        'number-of-pools-created',
      ),
      {},
      {
        Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        'x-org-id': orgId,
      },
    )
  }

  export const getPerspectivePermissions = async (
    userId: number,
    orgId: number,
  ): Promise<PerspectivePermissionEntity> => {
    try {
      const permission: PerspectivePermissionEntity = await HttpUtils.getJson(
        HttpUtils.buildUri(
          process.env.IAM_API_URI,
          'product',
          'get-perspective-permissions',
        ),
        {},
        {
          'x-org-id': orgId,
          'x-user-id': userId,
          Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        },
      )

      return permission
    } catch (e) {
      logger.error(e)
      return {
        needToFilterPerspective: false,
        entityIds: [],
        organizationalIds: [],
      }
    }
  }

  export const getBudgetByPerspective = async ({
    orgId,
    perspectiveId,
  }: {
    orgId: number
    perspectiveId: number
  }): Promise<number> => {
    if (!orgId || !perspectiveId) {
      return 0
    }
    try {
      const res = await HttpUtils.getJson(
        HttpUtils.buildUri(
          process.env.IAM_API_URI,
          'perspective-hierarchy',
          'get-budget-entity',
        ),
        { perspectiveId },
        {
          'x-org-id': orgId,
          Authorization: `Bearer ${process.env.EXTERNAL_ACCESS_TOKEN}`,
        },
      )
      return res
    } catch (e) {
      logger.error(e)
      return 0
    }
  }
}

export default PlatformIAMUtils
