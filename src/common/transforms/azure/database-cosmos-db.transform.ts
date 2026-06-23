import { DatabaseAccountGetResults } from '@azure/arm-cosmosdb'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AzureDatabaseCosmosDBTransform(
  cosmosDB: DatabaseAccountGetResults,
): ResourceDataInterface {
  const {
    id,
    name,
    location,
    provisioningState,
    systemData: { createdAt },
  } = cosmosDB

  return {
    cloudId: id as string,
    variant: cosmosDB,
    name: name,
    resourceCreatedTime: createdAt,
    regionId: location?.replace(/\s/g, '')?.toLocaleLowerCase(),
    resourceState:
      ResourceStateMapper.COSMOS_DB.AZURE[
        provisioningState?.toLocaleUpperCase() || cosmosDB?.provisioningState
      ],
  }
}
