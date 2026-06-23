import { ResourceDataDisplayInterface } from '../../interfaces/resource-data.interface'
import { DoCeInstanceInterface } from '../../interfaces/do'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataState } from '../../../@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function DoCeInstanceDisplayTransform(
  instance: DoCeInstanceInterface,
): ResourceDataDisplayInterface {
  const {
    id,
    name,
    status,
    region: { slug: regionId },
    tags,
    size_slug,
    memory,
  } = instance
  return {
    name: name || String(id),
    cloudId: id.toString(),
    variant: instance,
    resourceCreatedTime: new Date(
      instance[ResourceFieldMapper[CloudProvider.DO].CREATED_AT],
    ),
    resourceState:
      (status && ResourceStateMapper.INSTANCE.DO[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
    CPUPlatform: '',
    tags: tags,
    instanceType: size_slug,
    memory: memory.toString(),
  }
}
