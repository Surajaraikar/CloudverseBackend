import { Controller, Get, Logger } from '@nestjs/common'
import { DataFromToken } from '../../../../common/decorators/token.decorator'
import { K8sClusterService } from './k8s-cluster.service'

@Controller('cluster')
export class K8sClusterController {
  constructor(private readonly k8sClusterService: K8sClusterService) {}
  private logger = new Logger(K8sClusterController.name)

  @Get('agent.yaml')
  async getInstallAgentCommand(@DataFromToken() data) {
    try {
      return this.k8sClusterService.generateAgentYaml(data)
    } catch (error) {
      this.logger.error(error)
    }
  }
}
