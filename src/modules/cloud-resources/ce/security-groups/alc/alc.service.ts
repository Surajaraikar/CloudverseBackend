import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AlcClient, AlcRegionUtil } from '../../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../../common/interfaces/alc/alc-credentials.interface'
import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import * as $Util from '@alicloud/tea-util'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AlcCeSecurityGroupService
  implements
    CloudApiMethodsInterface<$Ecs20140526.DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCeSecurityGroupService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<
    $Ecs20140526.DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup[]
  > {
    const { orgId, id, credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential
    let arrData = []
    try {
      const AlcRegion = await AlcRegionUtil.ECS(
        decryptedCredentials as IAlcCredential,
      )
      for (const { regionId, regionEndpoint } of AlcRegion) {
        this.logger.log(`[${orgId}] Region ID => ${regionId}`)
        try {
          const dataResponse = []
          const data = await this.getByRegion(credentials as CipherData, {
            endpoint: regionEndpoint,
            regionId,
          })

          // Get security permission
          const credentialAttribute = decryptedCredentials as IAlcCredential
          credentialAttribute.endpoint = regionEndpoint
          const clientAttribute = new AlcClient(
            credentialAttribute,
          ).ESCInstance()

          for (const item of data) {
            const describeRequestAttribute =
              new $Ecs20140526.DescribeSecurityGroupAttributeRequest({
                securityGroupId: item.securityGroupId,
                regionId,
              })
            const permission = await this.getSecurityGroupAttribute(
              clientAttribute,
              describeRequestAttribute,
            ).catch((e) =>
              this.logger.warn(
                `[${orgId}] Failed to get permission security group ${item.securityGroupId} - ${regionId}: ${e.message}`,
              ),
            )
            item.regionId = regionId
            item.permission = permission
            dataResponse.push(item)
          }

          arrData = [...arrData, ...dataResponse]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${regionId}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Security Group => ${arrData.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.ALC_FAILED_TO_SYNC_SECURITY_GROUP}${id}: ${e.message}`,
      )
    }

    return arrData
  }

  async getByRegion(credentials: CipherData, params: any) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    const { regionId, endpoint } = params
    decryptedCredentials.endpoint = endpoint
    const client = new AlcClient(decryptedCredentials).ESCInstance()
    const describeRequest = new $Ecs20140526.DescribeImagesRequest({
      regionId,
      pageSize: 50,
      pageNumber: 1,
    })
    return await this.getSecurityGroups(client, describeRequest, [])
  }

  async getSecurityGroups(
    client: Ecs20140526,
    describeRequest: $Ecs20140526.DescribeSecurityGroupsRequest,
    results: $Ecs20140526.DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup[],
  ): Promise<
    $Ecs20140526.DescribeSecurityGroupsResponseBodySecurityGroupsSecurityGroup[]
  > {
    const data = await client.describeSecurityGroupsWithOptions(
      describeRequest,
      this.runtime,
    )

    const { securityGroups, pageNumber, pageSize, totalCount } = data.body
    results = [...results, ...securityGroups.securityGroup]

    if (pageSize * pageNumber < totalCount) {
      describeRequest.pageNumber++
      return await this.getSecurityGroups(client, describeRequest, results)
    }

    return results
  }

  async getSecurityGroupAttribute(
    client: Ecs20140526,
    describeRequestAttribute: $Ecs20140526.DescribeSecurityGroupAttributeRequest,
  ): Promise<
    $Ecs20140526.DescribeSecurityGroupAttributeResponseBodyPermissionsPermission[]
  > {
    const data = await client.describeSecurityGroupAttributeWithOptions(
      describeRequestAttribute,
      this.runtime,
    )

    const {
      permissions: { permission },
    } = data.body

    return permission
  }
}
