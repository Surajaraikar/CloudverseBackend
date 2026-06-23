import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'

import { K8sNamespaceService } from '../namespace/k8s-namespace.service'
import { K8sPodService } from '../pod/k8s-pod.service'
import { JobInfoService } from '@modules/job-info/job-info.service'
import { DataMappingModule } from '@modules/data-mapping/data-mapping.module'
import { ResourceTypeService } from '@modules/resource-type/resource-type.service'
import { K8sNodeService } from '../node/k8s-node.service'
import { ResourceMetricsModule } from '@modules/resource-metrics/resource-metrics.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { PersistentVolumesService } from './persistent-volumes.service'
import { PersistentVolumesResolver } from './persistent-volumes.resolver'
import { GcpPersistentVolumesService } from './gcp/persistent-volumes-gcp.service'
import { GcpK8sNodeService } from '../node/gcp/k8s-node-gcp.service'
import { AzureContainerNamespaceService } from '../namespace/azure/azure.namespace.service'
import { GcpContainerNamespaceService } from '../namespace/gcp/gcp.namespace.service'
import { AWSContainerNamespaceService } from '../namespace/aws/aws.namespace.service'
import { AzureContainerPodService } from '../pod/azure/azure.pod.service'
import { GcpContainerPodService } from '../pod/gcp/gcp.pod.service'
import { AWSContainerPodService } from '../pod/aws/aws.pod.service'
import { AwsPersistentVolumesService } from './aws/persistent-volumes-aws.service'

@Module({
  imports: [
    SecurityModule,
    DataMappingModule,
    ResourceMetricsModule,
    RedisCacheModule,
  ],
  providers: [
    PersistentVolumesService,
    PersistentVolumesResolver,
    K8sNamespaceService,
    K8sPodService,
    K8sNodeService,
    GcpK8sNodeService,
    GcpPersistentVolumesService,
    AwsPersistentVolumesService,
    GcpContainerPodService,
    AWSContainerPodService,
    AzureContainerNamespaceService,
    GcpContainerNamespaceService,
    AzureContainerPodService,
    ResourceTypeService,
    AWSContainerNamespaceService,
    JobInfoService,
  ],
  exports: [PersistentVolumesService],
})
export class PersistentVolumesModule {}
