import { K8sClusterResolver } from '@modules/cloud-resources/container/k8s-cluster/k8s-cluster.resolver'
import { SecurityModule } from '@modules/security/security.module'
import { Module } from '@nestjs/common'
import { AzureContainerNamespaceService } from '../namespace/azure/azure.namespace.service'
import { AWSKubernetesClusterService } from './aws/kubernetes-cluster-aws.service'
import { AzureK8sClusterService } from './azure/azure.service'
import { GcpK8sClusterService } from './gcp/k8s-cluster-gcp.service'
import { GcpK8sNodeService } from '../node/gcp/k8s-node-gcp.service'
import { K8sClusterService } from './k8s-cluster.service'
import { K8sNamespaceService } from '../namespace/k8s-namespace.service'
import { AzureContainerPodService } from '../pod/azure/azure.pod.service'
import { K8sPodService } from '../pod/k8s-pod.service'
import { JobInfoService } from '@modules/job-info/job-info.service'
import { DataMappingModule } from '@modules/data-mapping/data-mapping.module'
import { ResourceTypeService } from '@modules/resource-type/resource-type.service'
import { GcpContainerNamespaceService } from '../namespace/gcp/gcp.namespace.service'
import { GcpContainerPodService } from '../pod/gcp/gcp.pod.service'
import { AWSContainerNamespaceService } from '../namespace/aws/aws.namespace.service'
import { AWSContainerPodService } from '../pod/aws/aws.pod.service'
import { K8sClusterController } from './k8s-cluster.controller'
import { K8sNodeService } from '../node/k8s-node.service'
import { ResourceMetricsModule } from '@modules/resource-metrics/resource-metrics.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'
import { PersistentVolumesService } from '../persistent-volumes/persistent-volumes.service'
import { GcpPersistentVolumesService } from '../persistent-volumes/gcp/persistent-volumes-gcp.service'
import { AwsPersistentVolumesService } from '../persistent-volumes/aws/persistent-volumes-aws.service'

@Module({
  imports: [
    SecurityModule,
    DataMappingModule,
    ResourceMetricsModule,
    RedisCacheModule,
  ],
  controllers: [K8sClusterController],
  providers: [
    K8sClusterService,
    GcpK8sClusterService,
    AWSKubernetesClusterService,
    AzureK8sClusterService,
    AzureContainerNamespaceService,
    AzureContainerPodService,
    GcpK8sNodeService,
    K8sClusterResolver,
    K8sNamespaceService,
    K8sPodService,
    K8sNodeService,
    PersistentVolumesService,
    GcpPersistentVolumesService,
    AwsPersistentVolumesService,
    ResourceTypeService,
    JobInfoService,
    GcpContainerNamespaceService,
    GcpContainerPodService,
    AWSContainerNamespaceService,
    AWSContainerPodService,
  ],
  exports: [K8sClusterService],
})
export class K8sClusterModule {}
