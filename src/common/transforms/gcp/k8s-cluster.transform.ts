import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ContainerInterface } from '../../interfaces/container.interface'

export default function GcpK8sClusterTransform(data: any): ContainerInterface {
  const { name, id, zone, createTime, status } = data
  const zoneSplit = zone.split('-')
  return {
    variant: data,
    cloudId: id,
    name: name,
    zoneId: zone,
    resourceState: ResourceDataState[status.toLocaleUpperCase()],
    regionId: zoneSplit[0] + '-' + zoneSplit[1],
    resourceCreatedTime: new Date(createTime),
  }
}
