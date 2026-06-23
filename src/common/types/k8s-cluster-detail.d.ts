export type K8sClusterDetail = {
  id: string
  cloudId: string
  kubernetesVersion: string
  platformVersion?: string
  nodeCount: number
  persistentVolumeCount?: number
  deploymentCount?: number
  podCIDR?: string
  serviceCIDR: string
  createdOn: date
  autoScaling?: boolean
  autopilot?: boolean
}
