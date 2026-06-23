export type NodeDetails = {
  id: string
  cloudId: string
  manageBy: string
  instanceType: string
  containerPod: string
  containerName: string
  pvCount: string
  container: {
    id: number
    name: string
    count: number
  }
  resourceType: string
  regionId: string
  createdAt: string
}
