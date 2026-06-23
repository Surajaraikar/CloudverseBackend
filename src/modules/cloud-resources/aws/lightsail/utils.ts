import { GetRegionsCommand, LightsailClient } from '@aws-sdk/client-lightsail'
import { AwsRegionsEnum } from '@common/enums/aws-regions.enum'
import { Logger } from '@nestjs/common'
import { AwsCredentialIdentityProvider } from '@smithy/types'

// this function using for filter regions can use by lightsail
export async function listSupportedRegions(
  logger: Logger,
  enabledRegions: string[],
  credentials: AwsCredentialIdentityProvider,
): Promise<Array<string>> {
  const DEFAULT_REGION = AwsRegionsEnum.VIRGINIA

  const client = new LightsailClient({
    region: DEFAULT_REGION,
    credentials,
  })

  try {
    const command = new GetRegionsCommand({})
    const response = await client.send(command)
    const supportedRegions = response.regions.map((region) => region.name)

    return enabledRegions.filter((element) =>
      supportedRegions.includes(element),
    )
  } catch (error) {
    logger.error('List Supported Regions Error:', error)
  }
}
