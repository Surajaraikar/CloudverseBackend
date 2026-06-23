import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AwsCostDailyApiService } from '../../cost-daily/aws/aws.service'
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class AwsCostWeeklyService
  implements CloudApiMethodsInterface<ResultByTime>
{
  constructor(private readonly securityService: SecurityService) {}
  private awsCostDailyService = new AwsCostDailyApiService(this.securityService)

  private logger = new Logger(AwsCostWeeklyService.name)

  async fetchAll(integration: Integration): Promise<ResultByTime[]> {
    return await this.awsCostDailyService.fetchAll(integration)
  }
}
