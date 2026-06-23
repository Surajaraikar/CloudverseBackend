import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail.d'

export default function ContainerK8sClusterDetailTransform(
  resourceData: PrismaResourceDataDetail,
): any {
  const {
    cloudId,
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
  } = resourceData
  return {
    INSTANCE_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: updatedBy, //not available in cloud response
    UPDATED_BY: updatedBy,
  }
}
