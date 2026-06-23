import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { AwsElasticBeanstalkService } from './aws/aws.service'
import AwsElastiBeanstalkAppTransform from '@common/transforms/aws/platform-elastic-beanstalk-application.transform'

@Injectable()
export class ElastiBeanstalkService implements CloudResourceInterface {
  constructor(
    private readonly awsElasticBeanstalkService: AwsElasticBeanstalkService,
  ) {}

  private logger = new Logger(ElastiBeanstalkService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsInstances = await this.awsElasticBeanstalkService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of awsInstances.cloudData) {
          res.push({
            ...AwsElastiBeanstalkAppTransform(instance),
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
