import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { google } from '@google-cloud/compute/build/protos/protos'
import IAddress = google.cloud.compute.v1.IAddress
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

export default function GcpCeGlobalAddressTransform(
  address: IAddress,
): ResourceDataInterface {
  const { id, name, status } = address
  return {
    cloudId: id as string,
    name: name || String(id),
    resourceState:
      (status &&
        ResourceStateMapper.GLOBAL_ADDRESS.GCP[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(address.creationTimestamp),
    variant: address,
  }
}
