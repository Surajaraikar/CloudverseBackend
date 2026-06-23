import {
  AvailabilityZone,
  LoadBalancerAddress,
  LoadBalancer,
} from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  FrontendIPConfiguration,
  LoadBalancer as AzureLoadBalancer,
} from '@azure/arm-network'
import { ZoneInfo as TccLoadBalancerZone } from 'tencentcloud-sdk-nodejs/tencentcloud/services/clb/v20180317/clb_models'

import { ILoadBalancerZone } from '@common/interfaces/resource-data.interface'
import { TccCeLoadBalancerInterface } from '@common/interfaces/tencent/tcc-ce-load-balancer.interface'

export function AwsCeAttachLoadBalancerDisplayTransform(
  loadBalancer: LoadBalancer,
): ILoadBalancerZone[] {
  const data = []
  if (loadBalancer?.AvailabilityZones?.length) {
    loadBalancer.AvailabilityZones.forEach((item: AvailabilityZone) => {
      if (item?.LoadBalancerAddresses?.length) {
        item.LoadBalancerAddresses.forEach((address: LoadBalancerAddress) => {
          const zone: ILoadBalancerZone = {}
          zone.zone = item.ZoneName
          zone.ipAddress = address.IpAddress
          data.push(zone)
        })
      } else {
        const zone: ILoadBalancerZone = {}
        zone.zone = item.ZoneName
        zone.ipAddress = ''
        data.push(zone)
      }
    })
  }

  return data
}

export function AzureCeAttachLoadBalancerDisplayTransform(
  loadBalancer: AzureLoadBalancer,
): ILoadBalancerZone[] {
  const data = []

  // if (loadBalancer?.backendAddressPools?.length) {
  //   loadBalancer.backendAddressPools.forEach(
  //     (backEndPool: BackendAddressPool) => {
  //       if (backEndPool?.loadBalancerBackendAddresses?.length) {
  //         backEndPool.loadBalancerBackendAddresses.forEach(
  //           (address: LoadBalancerBackendAddress) => {
  //             const zone: ILoadBalancerZone = {}
  //             zone.zone = loadBalancer.location
  //             zone.ipAddress = address.ipAddress
  //             data.push(zone)
  //           },
  //         )
  //       }
  //     },
  //   )
  // }

  if (loadBalancer?.frontendIPConfigurations?.length) {
    loadBalancer.frontendIPConfigurations.forEach(
      (frontEndIp: FrontendIPConfiguration) => {
        if (frontEndIp?.zones?.length) {
          frontEndIp.zones.forEach((frontEndzone) => {
            const zone: ILoadBalancerZone = {}
            zone.zone = `${loadBalancer.location} ${frontEndzone}`
            zone.ipAddress = frontEndIp.privateIPAddress
            data.push(zone)
          })
        }
      },
    )
  }

  return data
}

export function TccCeAttachLoadBalancerDisplayTransform(
  loadBalancer: TccCeLoadBalancerInterface,
): ILoadBalancerZone[] {
  const zones: TccLoadBalancerZone[] = []
  loadBalancer?.MasterZone && zones.push(loadBalancer.MasterZone)
  loadBalancer?.BackupZoneSet && zones.push(...loadBalancer.BackupZoneSet)
  const lbZones: ILoadBalancerZone[] = zones.map((z) => {
    return {
      zone: z.Zone,
      ipAddress: loadBalancer.LoadBalancerVips?.[0], // TODO: check for correctness
    }
  })

  return lbZones
}
