import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function GcpDatasetTransform(
  dataset: any,
): ResourceDataInterface {
  const { id, creationTime, datasetReference } = dataset
  const name = datasetReference.datasetId
  return {
    cloudId: id,
    name: name,
    resourceCreatedTime: new Date(Number(creationTime)),
    variant: dataset,
  }
}
