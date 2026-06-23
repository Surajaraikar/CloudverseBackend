import { ReservationResponse } from '@azure/arm-reservations'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeReservedInstanceTransform(
  reservedInstance: ReservationResponse,
): ResourceDataInterface {
  const {
    id,
    name,
    location,
    properties: { provisioningState, purchaseDate, displayName },
  } = reservedInstance

  return {
    cloudId: id as string,
    variant: reservedInstance,
    name: displayName || name,
    regionId: location,
    resourceCreatedTime: new Date(purchaseDate),
    resourceState:
      ResourceStateMapper.RESERVED_INSTANCE.AZURE[
        provisioningState.toLocaleUpperCase()
      ],
  }
}
