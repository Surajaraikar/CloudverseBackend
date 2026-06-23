import { FirewallDetailInterface } from '../../interfaces/asset-detail.interface'
import { PrismaResourceDataDetail } from '../../types/cloud-resource-detail'

export default function CeFirewallDetailTransform(
  resourceData: PrismaResourceDataDetail,
): FirewallDetailInterface {
  const {
    cloudId,
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
  } = resourceData
  return {
    FIREWALL_ID: cloudId,
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, //not available in cloud response
    UPDATED_BY: updatedBy,
  }
}
