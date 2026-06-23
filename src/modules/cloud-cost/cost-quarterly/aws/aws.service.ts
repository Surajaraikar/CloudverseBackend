import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { ResultByTime } from '@aws-sdk/client-cost-explorer'
import { AwsCostMonthlyService } from '../../cost-monthly/aws/aws.service'
import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { SecurityService } from '../../../security/security.service'

@Injectable()
export class AwsCostQuarterlyService
  implements CloudApiMethodsInterface<ResultByTime>
{
  constructor(private readonly securityService: SecurityService) {}
  private awsCostMonthlyService = new AwsCostMonthlyService(
    this.securityService,
  )

  private logger = new Logger(AwsCostQuarterlyService.name)

  async fetchAll(integration: Integration): Promise<ResultByTime[]> {
    return await this.awsCostMonthlyService.fetchAll(integration)
  }
}
