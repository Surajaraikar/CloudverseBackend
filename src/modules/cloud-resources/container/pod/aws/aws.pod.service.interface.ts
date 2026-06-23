import { K8sNamespace, K8sNode, K8sPod } from 'prisma/generated/k8s-client'

export namespace AwsContainerPodServiceNamespace {
  export type K8sPodWithNamespaceAndNode = K8sPod & {
    k8sNamespace: K8sNamespace | null
    k8sNode: K8sNode | null
  }
}
