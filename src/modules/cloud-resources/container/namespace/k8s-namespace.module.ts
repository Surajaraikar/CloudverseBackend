import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AzureContainerNamespaceService } from './azure/azure.namespace.service'
import { K8sNamespaceService } from './k8s-namespace.service'
import { K8sNamespaceResolver } from './k8s-namespace.resolver'
import { GcpContainerNamespaceService } from './gcp/gcp.namespace.service'
import { AWSContainerNamespaceService } from './aws/aws.namespace.service'

@Module({
  imports: [SecurityModule],
  controllers: [],
  providers: [
    K8sNamespaceService,
    K8sNamespaceResolver,
    AzureContainerNamespaceService,
    GcpContainerNamespaceService,
    AWSContainerNamespaceService,
  ],
  exports: [K8sNamespaceService],
})
export class K8sNamespaceModule {}
