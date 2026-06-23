import { K8sNodeService } from '@modules/cloud-resources/container/node/k8s-node.service'
import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { K8sNodeResolver } from '@modules/cloud-resources/container/node/k8s-node.resolver'
import { ResourceMetricsModule } from '../../../resource-metrics/resource-metrics.module'
import { RedisCacheModule } from '../../../redis-cache/redis-cache.module'

@Module({
  imports: [SecurityModule, ResourceMetricsModule, RedisCacheModule],
  controllers: [],
  providers: [K8sNodeService, K8sNodeResolver],
  exports: [K8sNodeService],
})
export class K8sNodeModule {}
