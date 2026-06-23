import { Injectable, Logger } from '@nestjs/common'
import {
  AccountClient,
  ListRegionsCommand,
  ListRegionsCommandInput,
} from '@aws-sdk/client-account'
import { CloudProvider, Integration } from '@prisma/client'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { AwsRegions } from '@common/constants/region.constant'
import {
  GetResourcesCommand,
  ResourceGroupsTaggingAPI,
} from '@aws-sdk/client-resource-groups-tagging-api'
import { GetResourcesCommandInput } from '@aws-sdk/client-resource-groups-tagging-api/dist-types/commands/GetResourcesCommand'

@Injectable()
export class ClientAccountService {
  private logger = new Logger(ClientAccountService.name)
  private DEFAULT_REGION = 'us-east-1'

  constructor(private readonly securityService: SecurityService) {}

  /**
   * The function `listEnableRegions` lists all the enabled regions for an AWS account (AWS only)
   *
   * Ref:
   *  - https://aws.amazon.com/about-aws/global-infrastructure/regional-product-services/
   *  - https://docs.aws.amazon.com/general/latest/gr/aws-service-information.html
   *
   * @param {Integration} account - The `account` parameter is an object that represents an integration
   * account. It contains the following properties:
   * @returns a Promise that resolves to an array of strings.
   */
  async listEnableRegions(
    account: Pick<Integration, 'provider' | 'credentials'>,
  ): Promise<string[]> {
    const { provider, credentials } = account

    // Decrypt credentials
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    // Support only AWS
    if (provider !== CloudProvider.AWS) {
      this.logger.warn(`Provider ${provider} is not supported`)
      return []
    }

    try {
      const client = new AccountClient({
        region: this.DEFAULT_REGION,
        credentials: decryptedCredentials,
      })

      // List all available regions (enabled by user and enabled by default)
      // ValidationException: [numeric instance is greater than the required maximum (maximum: 50, found: 100)]
      const input: ListRegionsCommandInput = {
        MaxResults: 50,
        RegionOptStatusContains: ['ENABLED', 'ENABLED_BY_DEFAULT'],
      }

      const command = new ListRegionsCommand(input)
      const response = await client.send(command)

      // TODO: cache the result
      return response.Regions.map((region) => region.RegionName)
    } catch (e) {
      this.logger.warn(
        `listEnableRegions - Failed to list regions: ${e.message}`,
      )
      return AwsRegions
    }
  }

  /**
   * This method is used to list the tags associated with a specific AWS resource.
   *
   * @async
   * @param {Pick<Integration, 'provider' | 'credentials'> | any} account - The account object that contains the provider and credentials.
   * @param {string} arn - The Amazon Resource Name (ARN) of the AWS resource.
   * @param region
   * @returns {Promise<any>} A promise that resolves to an array of tags associated with the resource.
   *
   * @throws Will throw an error if the provider is not AWS or if there is an error in the AWS request.
   */
  async listTagsByArn(
    account: Pick<Integration, 'provider' | 'credentials'> | any,
    arn: string,
    region = this.DEFAULT_REGION,
  ): Promise<any> {
    const { provider, credentials } = account

    // Decrypt the credentials
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )

    // Check if the provider is AWS, if not, log a warning and return an empty array
    if (provider !== CloudProvider.AWS) {
      this.logger.warn(`Provider ${provider} is not supported`)
      return []
    }

    try {
      // Create a new instance of the ResourceGroupsTaggingAPI with the decrypted credentials
      const taggingAPI = new ResourceGroupsTaggingAPI({
        credentials: decryptedCredentials,
        region,
      })

      const input: GetResourcesCommandInput = {
        ResourceARNList: [arn],
      }
      const command = new GetResourcesCommand(input)
      const response = await taggingAPI.send(command)

      // Return the tags of the first resource in the response
      return response.ResourceTagMappingList[0]?.Tags
    } catch (e) {
      // Log the error and a custom error message
      this.logger.error(e)
      this.logger.error(`listTagsByArn - Failed to list tags: ${e.message}`)
      // Return an empty array in case of error
      return []
    }
  }
}
