import { GCP_FIREWALL_ENUM } from '../../../../common/enums/asset-detail.enum'
import {
  FirewallAttachRuleInterface,
  IFirewallRule,
} from '../../../../common/interfaces/resource-data.interface'

function getFirewallRuleDO(rules): IFirewallRule[] {
  const ruleBound = []
  if (rules?.length) {
    rules.forEach((item) => {
      let addresses = []
      if (item?.sources?.addresses?.length) {
        addresses = item.sources.addresses
      } else if (item?.destinations?.addresses?.length) {
        addresses = item.destinations.addresses
      }

      if (addresses.length) {
        addresses.forEach((address) => {
          const rule = {
            port: item.ports,
            ipAddress: address,
            protocol: item.protocol,
          }
          ruleBound.push(rule)
        })
      }
    })
  }
  return ruleBound
}

export function DoCeAttachFirewallDisplayTransform(
  firewall: any,
): FirewallAttachRuleInterface {
  const inboundRules = getFirewallRuleDO(firewall.inbound_rules)
  const outboundRules = getFirewallRuleDO(firewall.outbound_rules)
  return {
    inboundRules,
    outboundRules,
  }
}

export function GcpCeAttachFirewallDisplayTransform(
  firewall: any,
): FirewallAttachRuleInterface {
  let inboundRules = []
  let outboundRules = []
  const rules = []
  if (firewall?.allowed?.length) {
    firewall.allowed.forEach((item) => {
      if (item?.ports?.length) {
        item.ports.forEach((port) => {
          const rule = {
            port: port,
            protocol: item.IPProtocol,
          }
          rules.push(rule)
        })
      }
    })
  }

  if (firewall.direction == GCP_FIREWALL_ENUM.INGRESS) {
    inboundRules = rules
  } else {
    outboundRules = rules
  }

  if (firewall?.sourceRanges?.length) {
    firewall.sourceRanges.forEach((address) => {
      if (inboundRules.length) {
        inboundRules = inboundRules.map((item) => {
          item.ipAddress = address
          return item
        })
      }

      if (outboundRules.length) {
        outboundRules = outboundRules.map((item) => {
          item.ipAddress = address
          return item
        })
      }
    })
  }
  return {
    inboundRules,
    outboundRules,
  }
}

export function AzureCeAttachFirewallDisplayTransform(
  firewall: any,
): FirewallAttachRuleInterface {
  // TODO: dont have info
  const inboundRules = []
  const outboundRules = []
  return {
    inboundRules,
    outboundRules,
  }
}
