import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { AwsElasticBeanstalkEnvService } from './aws/aws.service'
import AwsElastiBeanstalkEnvTransform from '@common/transforms/aws/platform-elastic-beanstalk-env.transform'

@Injectable()
export class ElastiBeanstalkEnvService implements CloudResourceInterface {
  constructor(
    private readonly awsElasticBeanstalkEnvService: AwsElasticBeanstalkEnvService,
  ) {}

  private logger = new Logger(ElastiBeanstalkEnvService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsInstances = await this.awsElasticBeanstalkEnvService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of awsInstances.cloudData) {
          res.push({
            ...AwsElastiBeanstalkEnvTransform(instance),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsInstances.regions,
          syncStatus: awsInstances.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
