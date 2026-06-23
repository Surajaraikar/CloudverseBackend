import { google } from '@google-cloud/compute/build/protos/protos'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../../common/interfaces/resource-data.interface'
import IImage = google.cloud.compute.v1.IImage

export default function GcpCeImageTransform(
  image: IImage,
): ResourceDataInterface {
  const { id, status } = image
  return {
    cloudId: id as string,
    name: image.name,
    resourceState:
      (status && ResourceStateMapper.IMAGE.GCP[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(image.creationTimestamp),
    variant: image,
  }
}
