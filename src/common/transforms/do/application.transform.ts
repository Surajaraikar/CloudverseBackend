import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoApplicationInterface } from '../../interfaces/do'
import { ResourceFieldMapper } from '../../constants/resource-status.constant'
import { CloudProvider } from '../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

export default function DoApplicationTransform(
  application: DoApplicationInterface,
): ResourceDataInterface {
  const { id, spec, region } = application
  const regionId = region?.data_centers[0] || region?.slug
  return {
    name: spec?.name || String(id),
    cloudId: id.toString(),
    variant: application,
    resourceCreatedTime: new Date(
      application[ResourceFieldMapper[CloudProvider.DO].CREATED_AT],
    ),
    regionId,
  }
}
