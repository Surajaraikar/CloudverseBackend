import { Integration } from '@prisma/client'
import { PrismaResourceDataDetail } from '../types/cloud-resource-detail'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'

export interface CloudResourceInterface {
  fetchAll(
    jobId: number,
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<any>

  extractVariant?(resourceData: PrismaResourceDataDetail): Promise<any>

  listByCeInstanceId?(resourceData: PrismaResourceDataDetail): Promise<any[]>

  getByInstanceId?(resourceData: PrismaResourceDataDetail): Promise<any>

  getImage?(resourceData: PrismaResourceDataDetail): Promise<any>

  listSubnets?(resourceData: PrismaResourceDataDetail): Promise<any[]>

  listRulesByCeFirewall?(resourceData: PrismaResourceDataDetail): Promise<any[]>

  listByCeHostId?(resourceData: PrismaResourceDataDetail): Promise<any[]>

  listPrivateIpAddress?(resourceData: PrismaResourceDataDetail): Promise<any>

  listSecurityGroupPermissions?(
    resourceData: PrismaResourceDataDetail,
  ): Promise<any>

  listZoneLoadBalancer?(resourceData: PrismaResourceDataDetail): Promise<any>

  listCIDRAssociationVPC?(resourceData: PrismaResourceDataDetail): Promise<any>

  listBlockDeviceByCeSpotInstance?(
    resourceData: PrismaResourceDataDetail,
  ): Promise<any[]>
}
