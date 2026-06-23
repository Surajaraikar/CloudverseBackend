import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { LoadBalancerDetailInterface } from '@common/interfaces/asset-detail.interface'

export default function CeLoadBalancerDetailTransform(
  resourceData: PrismaResourceDataDetail,
): LoadBalancerDetailInterface {
  const {
    zoneId,
    regionId,
    createdBy,
    updatedBy,
    resourceCreatedTime,
    variant,
    jobInfo: {
      integration: { provider },
    },
  } = resourceData

  const base = {
    REGION: regionId,
    AVAILABILITY_ZONE: zoneId,
    CREATED_ON: resourceCreatedTime,
    CREATED_BY: createdBy,
    UPDATED_ON: null, // not available in cloud response
    UPDATED_BY: updatedBy,
    SCHEME: extractVariant('SCHEME', provider, variant),
    IP_ADDRESS_SCHEME: extractVariant('IP_ADDRESS_SCHEME', provider, variant),
    DNS_NAME: extractVariant('DNS_NAME', provider, variant),
  }

  if (provider === CloudProvider.AZURE) {
    Object.assign(base, {
      SKU: extractVariant('SKU', provider, variant),
      FRONTEND_IP_CONFIGURATIONS: extractVariant(
        'FRONTEND_IP_CONFIGURATIONS',
        provider,
        variant,
      ),
      BACKEND_ADDRESS_POOLS: extractVariant(
        'BACKEND_ADDRESS_POOLS',
        provider,
        variant,
      ),
      LOAD_BALANCING_RULES: extractVariant(
        'LOAD_BALANCING_RULES',
        provider,
        variant,
      ),
      HEALTH_PROBES: extractVariant('HEALTH_PROBES', provider, variant),
    })
  }

  return base
}

const extractVariant = (field: string, provider: string, variant: any): any => {
  const handlers: Record<
    string,
    Partial<Record<string, (variant: any) => any>>
  > = {
    [CloudProvider.AWS]: {
      SCHEME: (v) => v?.Scheme,
      DNS_NAME: (v) => v?.DNSName,
    },
    [CloudProvider.AZURE]: {
      SKU: (v) => ({
        name: v?.sku?.name,
        tier: v?.sku?.tier,
      }),
      FRONTEND_IP_CONFIGURATIONS: (v) =>
        v?.frontendIPConfigurations?.map((ip) => {
          const parts = ip.subnet?.id?.split('/') ?? []
          return {
            id: ip.id,
            name: ip.name,
            subnet: parts[parts.indexOf('subnets') + 1],
            virtualNetworks: parts[parts.indexOf('virtualNetworks') + 1],
            privateIPAddress: ip.privateIPAddress,
            provisioningState: ip.provisioningState,
            addressVersion: ip.privateIPAddressVersion,
            allocationMethod: ip.privateIPAllocationMethod,
            zones: ip.zones,
          }
        }),
      BACKEND_ADDRESS_POOLS: (v) =>
        v?.backendAddressPools?.map((pool) => ({
          id: pool.id,
          name: pool.name,
          vMSSInstancesAttached: pool.backendIPConfigurations?.map((config) => {
            const match = config.id.match(/networkInterfaces\/([^/]+)/)
            return match ? match[1] : null
          }),
        })),
      LOAD_BALANCING_RULES: (v) =>
        v?.loadBalancingRules?.map((rule) => ({
          id: rule.id,
          name: rule.name,
          protocol: rule.protocol,
          frontendPort: rule.frontendPort,
          backendPort: rule.backendPort,
          probe: rule.probe?.id?.split('/').pop(),
          disableOutboundSnat: rule.disableOutboundSnat,
          enableTcpReset: rule.enableTcpReset,
          idleTimeoutInMinutes: rule.idleTimeoutInMinutes,
        })),
      HEALTH_PROBES: (v) =>
        v?.probes?.map((probe) => ({
          id: probe.id,
          name: probe.name,
          port: probe.port,
          protocol: probe.protocol,
          requestPath: probe.requestPath,
          threshold: probe.numberOfProbes,
          intervalInSeconds: probe.intervalInSeconds,
        })),
    },
  }

  return handlers[provider]?.[field]?.(variant) ?? ''
}
