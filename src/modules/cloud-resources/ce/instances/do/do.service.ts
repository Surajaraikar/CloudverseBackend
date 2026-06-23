import { CloudApiMethodsInterface } from '../../../../../common/interfaces/cloud-api-methods.interface'
import {
  DoCeInstanceInterface,
  DoCredentialsInterface,
} from '../../../../../common/interfaces/do/index'
import { DOApiUri } from '../../../../../common/constants/cloudinit.constant'
import { HttpUtils } from '../../../../../utils'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class DoCeInstanceService
  implements CloudApiMethodsInterface<DoCeInstanceInterface>
{
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(integration: Integration): Promise<DoCeInstanceInterface[]> {
    try {
      const { credentials } = integration
      const decryptedCredentials = await this.securityService.decrypt(
        credentials as CipherData,
      )
      const doCredentials = decryptedCredentials as DoCredentialsInterface

      const response = await HttpUtils.getJson(
        HttpUtils.buildUri(DOApiUri, 'droplets'),
        null,
        {
          Authorization: `Bearer ${doCredentials.accessToken}`,
        },
      )

      return response.droplets || []
    } catch (e) {
      throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_SYNC_INSTANCE)
    }
  }

  // async create(
  //   credentials: DoCredentialsDto,
  //   dto: CreateDoCeInstanceDto,
  // ): Promise<Instance> {
  //   const { accessToken } = credentials
  //   const params = dto.toDoParams()
  //   try {
  //     const response = await HttpUtils.postJson(
  //       HttpUtils.buildUri(DOApiUri, 'droplets'),
  //       params,
  //       {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     )

  //     const { droplet } = response
  //     if (!droplet) throw new Error(ErrorMessage.DO_FAIL_TO_CREATE_INSTANCE)
  //     return droplet
  //   } catch (e) {
  //     throw new BadRequestException(e, ErrorMessage.DO_FAIL_TO_CREATE_INSTANCE)
  //   }
  // }
}
