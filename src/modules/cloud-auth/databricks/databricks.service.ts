import { Injectable, Logger } from '@nestjs/common'
import { SecurityService } from '../../security/security.service'
import { Integration } from '../../integrations/entities/integration.entity'
import { CipherData } from '../../../common/types/cipher-credentials'
import AwsS3Utils from '../../../utils/aws.s3.utils'
import DataBricksUtils from '../../../utils/databricks.utils'
@Injectable()
export class CloudAuthDataBricksService {
  private logger = new Logger(CloudAuthDataBricksService.name)
  constructor(private readonly securityService: SecurityService) {}

  async checkAccess(integration: Integration): Promise<boolean> {
    try {
      const decryptedCredentials = await this.securityService.decrypt(
        integration.credentials as CipherData,
      )
      // Check if the prefix is set and the default bucket is set
      const { prefix } = decryptedCredentials
      if (
        !prefix ||
        !process.env.DATABRICKS_S3_BUCKET ||
        !process.env.DATABRICKS_S3_BUCKET_REGION
      ) {
        return false
      }
      this.logger.debug(
        `Bucket integration ${integration.id} prefix: ${decryptedCredentials.prefix}`,
      )
      return AwsS3Utils.checkFolderIsExist(
        process.env.DATABRICKS_S3_BUCKET_REGION,
        process.env.DATABRICKS_S3_BUCKET,
        decryptedCredentials.prefix,
      )
    } catch (e) {
      this.logger.warn(e)
    }
    return false
  }
}
