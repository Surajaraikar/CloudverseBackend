import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AzureContainerPodService } from './azure/azure.pod.service'
import { K8sPodService } from './k8s-pod.service'
import { K8sPodResolver } from './k8s-pod.resolver'
import { GcpContainerPodService } from './gcp/gcp.pod.service'
import { AWSContainerPodService } from './aws/aws.pod.service'

@Module({
  imports: [SecurityModule],
  controllers: [],
  providers: [
    K8sPodService,
    K8sPodResolver,
    AzureContainerPodService,
    GcpContainerPodService,
    AWSContainerPodService,
  ],
  exports: [K8sPodService],
})
export class K8sPodModule {}
