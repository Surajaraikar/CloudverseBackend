import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDatabaseCassandraTransform(
  cassandra: any,
): ResourceDataInterface {
  const {
    id,
    name,
    location,
    properties: { provisioningState },
  } = cassandra

  return {
    cloudId: id as string,
    variant: cassandra,
    name: name,
    resourceCreatedTime: new Date(cassandra?.systemData?.createdAt),
    regionId: location?.replace(/\s/g, '')?.toLocaleLowerCase(),
    resourceState:
      ResourceStateMapper.DB_CASSANDRA.AZURE[
        provisioningState?.toLocaleUpperCase()
      ],
  }
}
